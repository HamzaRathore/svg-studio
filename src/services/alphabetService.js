const Worldvectors = require("../models/Worldvectors");
const mongoose = require("mongoose");
const axios = require("axios");

// Helper function to proxy URLs using ID only
const proxyImageUrl = (id) => {
  return `/api/logo-vault?id=${id}`;
};

// Helper function to transform pictures array 
const transformPictures = (pictures, id) => {
  if (!pictures || !Array.isArray(pictures) || pictures.length === 0) return [];
  return [proxyImageUrl(id)];
};

// Fetch logos by alphabet
const fetchLogosByAlphabet = async (alphabet, page = 1, limit = 32) => {
  if (alphabet) {
    const skip = (parseInt(page) - 1) * limit;

    const filteredLogos = await Worldvectors.find({ alphabet: alphabet.toLowerCase() })
      .skip(skip)
      .limit(limit)
      .select("-source_logo_url -brand_url");
    const transformedLogos = filteredLogos.map(logo => ({
      ...logo.toObject(),
      logo_url: proxyImageUrl(logo._id), 
      pictures: transformPictures(logo.pictures, logo._id)
    }));

    const totalCount = await Worldvectors.countDocuments({ alphabet: alphabet.toLowerCase() });

    return {
      type: "filtered",
      count: totalCount,
      page: parseInt(page),
      data: transformedLogos,
    };
  }

  // Get grouped alphabets
  const alphabets = await Worldvectors.aggregate([
    { $sort: { created_at: -1 } },
    {
      $group: {
        _id: "$alphabet",
        logos: { $push: "$$ROOT" },
      },
    },
    {
      $project: {
        _id: 0,
        alphabet: "$_id",
        logos: {
          $map: {
            input: { $slice: ["$logos", 4] },
            as: "logo",
            in: {
              _id: "$$logo._id",
              name: "$$logo.name",
              logo_url: "$$logo.logo_url",
              download_count: "$$logo.download_count",
              created_at: "$$logo.created_at",
              alphabet: "$$logo.alphabet"
            },
          },
        },
      },
    }
  ]);

  // Transform URLs in grouped alphabets
  const transformedAlphabets = alphabets.map(alpha => ({
    ...alpha,
    logos: alpha.logos.map(logo => ({
      ...logo,
      logo_url: proxyImageUrl(logo._id) 
    }))
  }));

  const letters = transformedAlphabets.filter(a => /^[a-zA-Z]$/.test(a.alphabet));
  const numbers = transformedAlphabets.filter(a => /^[0-9]$/.test(a.alphabet));

  letters.sort((a, b) => a.alphabet.localeCompare(b.alphabet));
  numbers.sort((a, b) => a.alphabet.localeCompare(b.alphabet));

  const sortedAlphabets = [...letters, ...numbers];

  return {
    type: "grouped",
    count: sortedAlphabets.length,
    data: sortedAlphabets,
  };
};

// Fetch single logo
const fetchSingleLogo = async (id) => {
  if (!id) throw new Error("ID is required");

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid ID format");
  }

  const logo = await Worldvectors.findById(id).select("-source_logo_url -brand_url");
  if (!logo) throw new Error("Product not found");

  // Transform the logo object to include proxy URL in pictures
  const transformedLogo = {
    ...logo.toObject(),
    pictures: transformPictures(logo.pictures, logo._id)
  };

  return transformedLogo;
};

// Proxy SVG Download
const proxySVGDownloadService = async (url) => {
  if (!url || !url.startsWith("http")) {
    throw new Error("Invalid URL");
  }

  const response = await axios.get(url, {
    responseType: "text",
    timeout: 10000,
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/svg+xml,*/*;q=0.8",
    },
  });

  if (!response.data || !response.data.includes("<svg")) {
    throw new Error("Response is not SVG content");
  }

  return response.data;
};

// Increment Download Count
const incrementWorldvectorDownloadService = async (id) => {
  try{
  const updated = await Worldvectors.findByIdAndUpdate(
    id,
    { $inc: { download_count: 1 }, $set: { download_time: new Date() } },
    { new: true }
  );

  if (updated) {
    const transformed = updated.toObject();
    delete transformed.brand_url; 
    transformed.pictures = transformPictures(transformed.pictures, transformed._id);
    return transformed;
  }
  } catch (err) {
    console.error('worldvector update failed:', err);
    return null;
  }
};

// Get Top Downloads
const getTopDownloadsService = async (limit = 12) => {
  const logos = await Worldvectors.find()
    .sort({ download_count: -1 })
    .limit(limit)
    .select("name logo_url download_count pictures");

  // Transform URLs
  return logos.map(logo => ({
    ...logo.toObject(),
    logo_url: proxyImageUrl(logo._id),
    pictures: transformPictures(logo.pictures, logo._id)
  }));
};

// Random 12 Worldvectors
const getRandomWorldvectorsService = async () => {
  const docs = await Worldvectors.aggregate([
    { $sample: { size: 12 } },
    {
      $project: {
        brand_url: 0,
        source_logo_url: 0
      }
    }
  ]);

  return docs.map(doc => ({
    ...doc,
    logo_url: proxyImageUrl(doc._id), 
    pictures: transformPictures(doc.pictures, doc._id)
  }));
};

const getLatestWorldvectorsService = async (limit = 8) => {
  const logos = await Worldvectors.find()
    .sort({ download_time: -1 })
    .limit(limit)
    .select('name pictures download_time');

  return logos.map(logo => ({
    ...logo.toObject(),
    pictures: transformPictures(logo.pictures, logo._id)
  }));
};

// Search
const searchAlphabets = async ({ name, logo_url, limit = 100 }) => {
  let filter = {};

  // If "name" is actually a URL, search in logo_url instead
  if (name) {
    if (/^https?:\/\//i.test(name)) {
      filter.logo_url = { $regex: name, $options: "i" };
    } else {
      filter.name = { $regex: name, $options: "i" };
    }
  }

  if (logo_url) {
    filter.logo_url = { $regex: logo_url, $options: "i" };
  }

  const results = await Worldvectors.find(filter)
    .sort({ created_at: -1 })
    .select("-source_logo_url -brand_url")
    .limit(limit);

  // Transform URLs
  return results.map(result => ({
    ...result.toObject(),
    logo_url: proxyImageUrl(result._id), // Serve first picture
    pictures: transformPictures(result.pictures, result._id)
  }));
};

module.exports = {
  fetchLogosByAlphabet,
  fetchSingleLogo,
  proxySVGDownloadService,
  incrementWorldvectorDownloadService,
  getLatestWorldvectorsService,
  getTopDownloadsService,
  getRandomWorldvectorsService,
  searchAlphabets,
};