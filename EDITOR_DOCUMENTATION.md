# SVG Editor - Clean Code Documentation

## Overview
This is a complete SVG editor built with Next.js that allows users to:
- View and edit SVG logos
- Change colors dynamically
- Transform (rotate, flip)
- Adjust dimensions
- Download in multiple formats

## Code Structure

### State Management (Lines 6-15)
All component state is clearly organized at the top:
- `logoData`: Stores the selected logo information from localStorage
- `svgContent`: Raw SVG text content for manipulation
- `svgUrl`: URL to display the SVG (can be original or modified blob)
- `svgColors`: Array of colors extracted from SVG
- `svgLayers`: Array of SVG layers/groups
- `scale`: Zoom level (50-200%)
- `selectedFormat`: Selected download format (SVG/PNG)
- `dimensions`: Width and height settings
- `transform`: Rotation and flip state

### Core Functions

#### 1. Load Logo Data (Lines 17-32)
- Reads selected logo from localStorage
- Fetches SVG content from URL
- Parses SVG to extract colors and layers

#### 2. fetchAndParseSVG (Lines 34-44)
- Fetches SVG content from URL
- Stores raw SVG text
- Triggers color and layer extraction

#### 3. extractSVGColors (Lines 46-65)
- Uses regex to find all fill/stroke colors
- Filters unique colors
- Creates color objects with names (Primary, Accent, Secondary)
- Falls back to default colors if none found

#### 4. extractSVGLayers (Lines 67-95)
- Parses SVG DOM to find groups and paths
- Creates layer objects with visibility and lock state
- Falls back to single "Logomark" layer if none found

#### 5. changeColor (Lines 97-108)
- Replaces color in SVG content
- Creates new blob URL for display
- Updates color list

#### 6. Transform Operations (Lines 110-114)
- `rotateLeft/Right`: Adjust rotation by ±90°
- `flipHorizontal/Vertical`: Toggle flip state
- `resetTransform`: Reset to original state

#### 7. Layer Operations (Lines 116-123)
- `toggleLayerVisibility`: Show/hide layers
- `toggleLayerLock`: Lock/unlock layers

#### 8. downloadAsset (Lines 125-142)
- Downloads SVG as selected format
- Creates blob and triggers download
- Uses logo name for filename

#### 9. getTransformStyle (Lines 144-150)
- Generates CSS transform string
- Combines rotation and flip values
- Adds smooth transition

## UI Sections

### Left Sidebar - Transform & Layers
- **Transform Controls**: 4 buttons for rotate and flip operations
- **Layers Panel**: Dynamically populated from SVG structure
  - Each layer has visibility (eye icon) and lock controls
  - Active layer highlighted with gray background

### Main Canvas
- **Top Bar**: Logo name, file type, status badges, undo/reset controls
- **Canvas**: Centered white box with SVG display
  - SVG transforms applied in real-time
  - Scales based on dimension and scale settings
- **Zoom Controls**: Bottom center, ±10% buttons
- **Status Badge**: "Editing as Guest" bottom left

### Right Sidebar - Appearance & Export
- **Appearance**: Dynamic color pickers extracted from SVG
  - Each color shows hex value and color picker input
  - Changes apply immediately to SVG
  
- **Dimensions**: Width/height inputs and scale slider
  - Numeric inputs for precise control
  - Slider for quick scaling (50-200%)
  
- **Format**: 4 format options (SVG, PNG, PDF, EPS)
  - SVG and PNG enabled
  - PDF and EPS locked (future feature)
  - Selected format highlighted with green border
  
- **Download Button**: Triggers download with selected format

## Data Flow

```
localStorage (selectedLogo)
  ↓
logoData state
  ↓
fetchAndParseSVG(url)
  ↓
svgContent ←→ svgUrl (for display)
  ↓
extractSVGColors() → svgColors[]
extractSVGLayers() → svgLayers[]
  ↓
User interactions → Update state
  ↓
Re-render with new values
```

## Key Features

### 1. Dynamic Color Extraction
- Automatically finds all colors in SVG
- Provides color picker for each
- Real-time color replacement

### 2. Real-time Transforms
- CSS transforms for smooth animations
- No server-side processing needed
- Instant visual feedback

### 3. Layer Management
- Auto-detects SVG structure
- Visibility and lock controls
- Fallback for simple SVGs

### 4. Clean State Management
- Single source of truth
- Clear separation of concerns
- Easy to extend and maintain

## Future Enhancements
- PNG download implementation
- PDF/EPS export
- Multiple layer selection
- Advanced color editing (gradient support)
- Undo/redo functionality
- Direct SVG path editing
