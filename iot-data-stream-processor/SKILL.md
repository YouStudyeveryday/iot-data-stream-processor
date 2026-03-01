---
name: iot-data-stream-processor
description: 物联网数据流实时处理器，基于TensorFlow.js和face-api.js实现边缘视频流分析与AI识别
version: 1.0.0
author: IoT Data Stream Processor Team
homepage: https://github.com/your-org/iot-data-stream-processor
emoji: "📹"
os: ["linux", "macos", "windows"]
requires:
  env:
    - MODEL_PATH
    - STREAM_URL
  bins:
    - node
    - npm
  config:
    - config.json
primaryEnv: STREAM_URL
always: false
skillKey: "stream"
tags: ["iot", "ai", "video", "edge-computing", "tensorflow", "face-recognition"]

# IoT-Data-Stream-Processor SKILL

## 核心功能

IoT-Data-Stream-Processor 是一个专为边缘计算设计的物联网数据流实时处理技能，提供以下核心功能：

- **实时视频流分析**：基于 TensorFlow.js COCO-SSD 模型进行高效的目标检测和识别
- **人员检测与计数**：精准识别场景中的人员并实时统计人数
- **车辆识别**：支持轿车、卡车、公交车等多种车辆类型的自动识别
- **动物检测**：能够识别猫、狗等常见动物
- **物品识别**：支持背包、行李箱、电子设备等多种物品的识别
- **人脸识别**：基于 face-api.js 实现高精度的人脸检测和识别
- **边缘计算支持**：所有AI模型推理在本地执行，无需依赖云端
- **实时数据流处理**：支持多路视频流的并发处理和实时事件触发

## 使用场景

- 当需要在边缘设备上部署实时视频分析能力时
- 当需要对摄像头捕捉的视频流进行智能识别和检测时
- 当需要统计人员流量、监测车辆通行或进行物品追踪时
- 当需要在本地实现人脸识别功能而不将视频数据上传到云端时
- 当需要在资源受限的边缘设备上运行AI模型推理时
- 当需要处理实时视频流数据并触发相应事件或告警时

## 功能限制

- 本技能仅支持基于视频流的分析，不支持静态图像处理
- 目标检测的准确率受视频质量和环境光照影响
- 人脸识别功能需要预先注册人脸数据才能进行身份识别
- 不支持深度学习模型的在线训练，仅支持推理
- 处理性能受限于设备硬件配置（CPU/GPU性能、内存大小等）
- 当前版本不支持自定义训练模型的导入，仅使用预置模型
- 最大支持的并发视频流数量取决于设备硬件性能

## 输出说明

技能输出为结构化的JSON格式数据，包含以下字段：

```json
{
  "timestamp": "2024-01-15T10:30:00Z",
  "stream_id": "camera-001",
  "detections": [
    {
      "type": "person",
      "label": "person",
      "confidence": 0.95,
      "bbox": [100, 150, 200, 300],
      "attributes": {
        "age": 30,
        "gender": "male"
      }
    },
    {
      "type": "vehicle",
      "label": "car",
      "confidence": 0.88,
      "bbox": [350, 200, 550, 400],
      "attributes": {
        "color": "red",
        "type": "sedan"
      }
    }
  ],
  "face_detections": [
    {
      "face_id": "face-001",
      "confidence": 0.99,
      "bbox": [110, 160, 190, 290],
      "landmarks": [[120, 170], [130, 175], ...],
      "recognition": {
        "person_id": "user-123",
        "name": "张三",
        "confidence": 0.98
      }
    }
  ],
  "statistics": {
    "person_count": 5,
    "vehicle_count": 3,
    "animal_count": 2,
    "item_count": 4
  },
  "events": [
    {
      "type": "person_entered",
      "timestamp": "2024-01-15T10:30:00Z",
      "data": {
        "person_id": "new-person-001",
        "location": [150, 225]
      }
    }
  ]
}
```

## 安装说明

### 通过ClawHub CLI安装（推荐）

```bash
npx clawhub@latest install iot-data-stream-processor
```

### 手动安装

1. 将技能克隆到本地目录：

```bash
git clone https://github.com/your-org/iot-data-stream-processor.git ~/.openclaw/skills/iot-data-stream-processor
```

2. 进入技能目录并安装依赖：

```bash
cd ~/.openclaw/skills/iot-data-stream-processor
npm install
```

3. 下载AI模型文件：

```bash
npm run download:models
```

### 依赖要求

- **运行环境**：Node.js 16.0+
- **操作系统**：Linux, macOS, Windows
- **外部工具**：
  - FFmpeg（用于视频流处理）
  - curl（用于模型下载）
- **硬件要求**：
  - CPU：支持AVX2指令集
  - 内存：至少4GB RAM（推荐8GB+）
  - GPU：可选，支持WebGL 2.0的显卡

## 配置指南

### 环境变量配置

创建 `.env` 文件并添加以下变量：

```env
# 必需配置
STREAM_URL=rtsp://camera-ip:554/stream
MODEL_PATH=./models

# 可选配置
GPU_ACCELERATION=true
MAX_CONCURRENT_STREAMS=4
DETECTION_THRESHOLD=0.7
FRAME_RATE=15
LOG_LEVEL=info

# 人脸识别配置
FACE_RECOGNITION_ENABLED=true
FACE_DB_PATH=./data/faces
FACE_THRESHOLD=0.8
```

### 配置文件设置

1. 复制示例配置文件：

```bash
cp config.example.json config.json
```

2. 编辑配置文件，根据需要调整参数：

```json
{
  "server": {
    "port": 3000,
    "host": "0.0.0.0"
  },
  "video": {
    "input": {
      "type": "rtsp",
      "reconnectInterval": 5000,
      "maxReconnectAttempts": 10
    },
    "processing": {
      "frameRate": 15,
      "resolution": "1080p",
      "gpuAcceleration": true
    }
  },
  "models": {
    "cocoSsd": {
      "enabled": true,
      "threshold": 0.7,
      "maxDetections": 20
    },
    "faceApi": {
      "enabled": true,
      "tinyFaceDetector": true,
      "detectExpressions": false,
      "detectAgeGender": false
    }
  },
  "detection": {
    "classes": {
      "person": true,
      "car": true,
      "truck": true,
      "bus": true,
      "cat": true,
      "dog": true,
      "backpack": true,
      "handbag": true,
      "laptop": true,
      "cell phone": true
    }
  },
  "alerts": {
    "enabled": true,
    "personCount": {
      "threshold": 10,
      "window": 60
    },
    "unauthorizedFace": {
      "enabled": true
    }
  }
}
```

### 验证安装

运行以下命令验证安装是否成功：

```bash
npx clawhub@latest test iot-data-stream-processor
```

## 示例代码

### 基本用法

最简单的使用方式，展示核心功能：

```javascript
const { StreamProcessor } = require('@iot/stream-processor');

// 初始化处理器
const processor = new StreamProcessor({
  streamUrl: 'rtsp://camera-ip:554/stream',
  models: ['cocoSsd', 'faceApi']
});

// 启动处理
(async () => {
  try {
    await processor.start();
    console.log('视频流处理已启动');
    
    // 监听检测结果
    processor.on('detection', (data) => {
      console.log('检测结果:', data);
    });
  } catch (error) {
    console.error('启动失败:', error);
  }
})();
```

### 高级用法

展示更复杂的使用场景和配置选项：

```javascript
const { StreamProcessor } = require('@iot/stream-processor');
const { EventManager } = require('@iot/event-manager');

// 使用自定义配置
const config = {
  streamUrl: 'rtsp://camera-ip:554/stream',
  models: {
    cocoSsd: {
      enabled: true,
      threshold: 0.75,
      classes: ['person', 'car', 'truck', 'bus']
    },
    faceApi: {
      enabled: true,
      tinyFaceDetector: false,
      detectExpressions: true,
      detectAgeGender: true
    }
  },
  processing: {
    frameRate: 30,
    gpuAcceleration: true,
    maxDetections: 50
  },
  alerts: {
    personCount: {
      threshold: 5,
      window: 30
    }
  }
};

const processor = new StreamProcessor(config);
const eventManager = new EventManager();

// 设置事件处理器
eventManager.on('person_count_exceeded', (data) => {
  console.log('警告：人员数量超过阈值', data);
  // 发送告警通知
  sendAlert(data);
});

eventManager.on('unauthorized_face_detected', (data) => {
  console.log('警告：检测到未授权人脸', data);
  // 触发安全流程
  triggerSecurityProcess(data);
});

// 启动处理
(async () => {
  try {
    await processor.start();
    
    // 将处理器事件连接到事件管理器
    processor.pipe(eventManager);
    
    // 监听特定类型的检测
    processor.on('vehicle:detected', (vehicle) => {
      console.log('车辆检测:', vehicle.label, vehicle.confidence);
    });
    
    processor.on('face:recognized', (face) => {
      console.log('人脸识别:', face.name, face.confidence);
    });
    
  } catch (error) {
    console.error('处理失败:', error);
  }
})();

// 多流处理示例
const streams = [
  'rtsp://camera-001:554/stream',
  'rtsp://camera-002:554/stream',
  'rtsp://camera-003:554/stream'
];

streams.forEach((streamUrl, index) => {
  const proc = new StreamProcessor({
    streamUrl,
    models: ['cocoSsd', 'faceApi']
  });
  
  proc.start().then(() => {
    console.log(`流 ${index + 1} 处理已启动`);
    
    proc.on('person_count', (count) => {
      console.log(`流 ${index + 1} 当前人数:`, count);
    });
  });
});
```

### 错误处理

展示如何处理常见错误和异常：

```javascript
const { StreamProcessor, errors } = require('@iot/stream-processor');

const processor = new StreamProcessor({
  streamUrl: 'rtsp://camera-ip:554/stream'
});

// 错误处理示例
processor.on('error', (error) => {
  if (error instanceof errors.StreamConnectionError) {
    console.error('视频流连接错误:', error.message);
    console.log('尝试重新连接...');
    handleStreamReconnection();
  } 
  else if (error instanceof errors.ModelLoadError) {
    console.error('模型加载错误:', error.message);
    console.log('检查模型路径是否正确');
  }
  else if (error instanceof errors.ProcessingError) {
    console.error('处理错误:', error.message);
    console.log('错误帧:', error.frameInfo);
  }
  else {
    console.error('未知错误:', error);
  }
});

// 使用try-catch的异步错误处理
(async () => {
  try {
    await processor.initialize();
    await processor.start();
    
    // 监听处理事件
    processor.on('frame_processed', (data) => {
      console.log('帧处理完成:', data.frameNumber);
    });
    
  } catch (error) {
    switch (error.code) {
      case 'STREAM_NOT_AVAILABLE':
        console.error('视频流不可用，请检查网络连接');
        break;
      case 'MODEL_NOT_FOUND':
        console.error('AI模型未找到，请运行: npm run download:models');
        break;
      case 'INSUFFICIENT_RESOURCES':
        console.error('系统资源不足，请关闭其他应用或升级硬件');
        break;
      default:
        console.error('发生错误:', error.message);
    }
    
    // 优雅关闭
    await processor.shutdown();
    process.exit(1);
  }
})();

// 资源清理和优雅关闭
process.on('SIGINT', async () => {
  console.log('\n正在关闭处理器...');
  try {
    await processor.stop();
    console.log('处理器已安全关闭');
    process.exit(0);
  } catch (error) {
    console.error('关闭时发生错误:', error);
    process.exit(1);
  }
});
```

### 数据导出示例

```javascript
const { StreamProcessor } = require('@iot/stream-processor');
const fs = require('fs');
const { createWriteStream } = require('fs');

const processor = new StreamProcessor({
  streamUrl: 'rtsp://camera-ip:554/stream'
});

// 导出为JSON文件
const jsonOutputStream = fs.createWriteStream('detections.json');

processor.on('detection', (data) => {
  jsonOutputStream.write(JSON.stringify(data) + '\n');
});

// 导出统计数据
processor.on('statistics', (stats) => {
  const statsData = {
    timestamp: new Date().toISOString(),
    ...stats
  };
  fs.appendFileSync('statistics.log', JSON.stringify(statsData) + '\n');
});

// 导出事件数据
const eventStream = createWriteStream('events.log');

processor.on('event', (event) => {
  eventStream.write(`${event.type}: ${JSON.stringify(event.data)}\n`);
});
```

## 故障排除

### 常见问题

**问题1：视频流连接失败**

```bash
# 解决方案：检查视频流URL是否正确，并测试连接
ffmpeg -i rtsp://camera-ip:554/stream -t 5 -f null -
```

**问题2：模型加载失败**

```bash
# 解决方案：重新下载模型
npm run download:models
# 或者手动下载并放置到正确的目录
mkdir -p ./models/coco-ssd
mkdir -p ./models/face-api
```

**问题3：处理性能低下**

```bash
# 解决方案：降低处理帧率或减少检测类别
# 在config.json中设置：
{
  "processing": {
    "frameRate": 10
  },
  "models": {
    "cocoSsd": {
      "maxDetections": 10
    }
  }
}
```

**问题4：内存占用过高**

```bash
# 解决方案：调整模型配置或减少并发流
# 使用Tiny模型版本：
{
  "models": {
    "faceApi": {
      "tinyFaceDetector": true
    }
  }
}
```

### 调试模式

启用详细日志输出：

```javascript
const processor = new StreamProcessor({
  streamUrl: 'rtsp://camera-ip:554/stream',
  debug: true,
  logLevel: 'debug'
});

// 或通过环境变量
process.env.LOG_LEVEL = 'debug';
```

---

**文档版本**: 1.0.0  
**最后更新**: 2024-01-15  
**维护者**: IoT Data Stream Processor Team