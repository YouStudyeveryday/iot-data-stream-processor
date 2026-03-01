const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { promisify } = require('util');
const { pipeline } = require('stream');
const streamPipeline = promisify(pipeline);

const config = require('../package.json').config;

// Models URLs
const MODEL_URLS = {
  cocoSsd: {
    base: 'https://tfhub.dev/tensorflow/tfjs-model/coco-ssd/1/default/1',
    files: ['model.json', 'group1-shard1of2', 'group1-shard2of2'],
    path: config.models.cocoSsdPath
  },
  faceApi: {
    base: 'https://justadudewhohacks.github.io/face-api.js/models',
    files: [
      'tiny_face_detector_model-weights_manifest.json',
      'tiny_face_detector_model-shard1',
      'face_landmark_68_model-weights_manifest.json',
      'face_landmark_68_model-shard1',
      'face_landmark_68_model-shard2',
      'face_recognition_model-weights_manifest.json',
      'face_recognition_model-shard1',
      'face_recognition_model-shard2',
      'face_recognition_model-shard3',
      'face_recognition_model-shard4',
      'face_expression_model-weights_manifest.json',
      'face_expression_model-shard1',
      'age_gender_model-weights_manifest.json',
      'age_gender_model-shard1',
      'age_gender_model-shard2'
    ],
    path: config.models.faceApiPath
  }
};

// Ensure directory exists
function ensureDirectoryExists(dirPath) {
  const resolvedPath = path.resolve(__dirname, '..', dirPath);
  if (!fs.existsSync(resolvedPath)) {
    fs.mkdirSync(resolvedPath, { recursive: true });
    console.log(`✓ Created directory: ${resolvedPath}`);
  }
  return resolvedPath;
}

// Download file with progress
async function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(destPath);
    let downloadedBytes = 0;

    protocol.get(url, (response) => {
      const totalBytes = parseInt(response.headers['content-length'], 10);
      
      response.on('data', (chunk) => {
        downloadedBytes += chunk.length;
        if (totalBytes) {
          const progress = ((downloadedBytes / totalBytes) * 100).toFixed(2);
          process.stdout.write(`\r  Downloading ${path.basename(destPath)}: ${progress}%`);
        }
      });

      response.on('end', () => {
        file.close();
        console.log(`\r  ✓ Downloaded ${path.basename(destPath)}             `);
        resolve();
      });

      response.pipe(file);
    }).on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });
  });
}

// Download COCO-SSD model
async function downloadCocoSsdModel() {
  console.log('\n📥 Downloading COCO-SSD model...');
  const modelDir = ensureDirectoryExists(config.models.cocoSsdPath);
  
  for (const file of MODEL_URLS.cocoSsd.files) {
    const url = `${MODEL_URLS.cocoSsd.base}/${file}`;
    const destPath = path.join(modelDir, file);
    
    if (fs.existsSync(destPath)) {
      console.log(`  ⏭  Skipping ${file} (already exists)`);
      continue;
    }
    
    try {
      await downloadFile(url, destPath);
    } catch (error) {
      console.error(`  ✗ Failed to download ${file}:`, error.message);
      throw error;
    }
  }
  
  console.log('✓ COCO-SSD model download complete\n');
}

// Download face-api.js model
async function downloadFaceApiModel() {
  console.log('📥 Downloading face-api.js model...');
  const modelDir = ensureDirectoryExists(config.models.faceApiPath);
  
  for (const file of MODEL_URLS.faceApi.files) {
    const url = `${MODEL_URLS.faceApi.base}/${file}`;
    const destPath = path.join(modelDir, file);
    
    if (fs.existsSync(destPath)) {
      console.log(`  ⏭  Skipping ${file} (already exists)`);
      continue;
    }
    
    try {
      await downloadFile(url, destPath);
    } catch (error) {
      console.error(`  ✗ Failed to download ${file}:`, error.message);
      throw error;
    }
  }
  
  console.log('✓ face-api.js model download complete\n');
}

// Main download function
async function downloadModels() {
  console.log('========================================');
  console.log('  IoT Data Stream Processor');
  console.log('  Model Download Script');
  console.log('========================================\n');

  try {
    // Download all models
    await Promise.all([
      downloadCocoSsdModel(),
      downloadFaceApiModel()
    ]);

    console.log('========================================');
    console.log('✓ All models downloaded successfully!');
    console.log('========================================\n');
    
    // Display model directory information
    console.log('Model locations:');
    console.log(`  COCO-SSD: ${path.resolve(__dirname, '..', config.models.cocoSsdPath)}`);
    console.log(`  face-api.js: ${path.resolve(__dirname, '..', config.models.faceApiPath)}`);
    console.log('\nYou can now start the server with: npm start\n');
    
  } catch (error) {
    console.error('\n========================================');
    console.error('✗ Model download failed!');
    console.error('========================================');
    console.error('\nError details:');
    console.error(error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\nPossible causes:');
      console.error('  - No internet connection');
      console.error('  - Firewall blocking download');
      console.error('  - Model server is temporarily unavailable');
    }
    
    console.error('\nPlease try again later or download the models manually.');
    console.error('For manual download, visit:');
    console.error(`  COCO-SSD: ${MODEL_URLS.cocoSsd.base}`);
    console.error(`  face-api.js: ${MODEL_URLS.faceApi.base}\n`);
    
    process.exit(1);
  }
}

// Run the download
if (require.main === module) {
  downloadModels();
}

module.exports = { downloadModels, MODEL_URLS };