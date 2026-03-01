# 智能体安全防护平台 - API接口文档

## 📘 文档说明

**当前状态**: 前端原型阶段，使用模拟数据  
**接口版本**: v1.0 (预留设计)  
**Base URL**: `https://api.agent-security.com/v1`  
**认证方式**: JWT Token  

> ⚠️ 注意：以下接口为预留设计，用于未来与后端对接。当前前端系统使用JavaScript生成的模拟数据。

## 🔐 认证接口

### 1. 用户登录

**接口地址**: `POST /auth/login`

**请求参数**:
```json
{
    "username": "admin",
    "password": "123456"
}
```

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| username | string | 是 | 用户名，长度4-20字符 |
| password | string | 是 | 密码，长度6-20字符 |

**响应示例**:
```json
{
    "code": 200,
    "message": "登录成功",
    "data": {
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        "expiresIn": 7200,
        "userInfo": {
            "id": 1,
            "username": "admin",
            "nickname": "系统管理员",
            "role": "admin",
            "avatar": "https://example.com/avatar.jpg",
            "permissions": ["dashboard:view", "threats:manage", "reports:export"]
        }
    }
}
```

**错误响应**:
```json
{
    "code": 401,
    "message": "用户名或密码错误",
    "data": null
}
```

### 2. 刷新Token

**接口地址**: `POST /auth/refresh`

**请求头**:
```
Authorization: Bearer {refreshToken}
```

**响应示例**:
```json
{
    "code": 200,
    "message": "Token刷新成功",
    "data": {
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        "expiresIn": 7200
    }
}
```

### 3. 用户登出

**接口地址**: `POST /auth/logout`

**请求头**:
```
Authorization: Bearer {token}
```

**响应示例**:
```json
{
    "code": 200,
    "message": "登出成功",
    "data": null
}
```

## 📊 仪表盘接口

### 4. 获取核心指标

**接口地址**: `GET /dashboard/metrics`

**请求头**:
```
Authorization: Bearer {token}
```

**查询参数**:
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| date | string | 否 | 日期，格式YYYY-MM-DD，默认今天 |

**响应示例**:
```json
{
    "code": 200,
    "message": "获取成功",
    "data": {
        "todayRequests": 5826,
        "blockedAttacks": 189,
        "protectedAgents": 96,
        "securityScore": 98,
        "comparedToYesterday": {
            "requests": "+12.5%",
            "blocks": "-5.2%",
            "agents": "+2",
            "score": "+1"
        }
    }
}
```

### 5. 获取威胁趋势

**接口地址**: `GET /dashboard/trend`

**查询参数**:
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| range | string | 否 | 时间范围：24h/7d/30d，默认24h |
| granularity | string | 否 | 粒度：hour/day，默认hour |

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "range": "24h",
        "granularity": "hour",
        "series": [
            {
                "name": "正常请求",
                "data": [245, 267, 289, 312, ...]
            },
            {
                "name": "警告事件",
                "data": [12, 15, 18, 22, ...]
            },
            {
                "name": "危险攻击",
                "data": [3, 5, 2, 8, ...]
            }
        ],
        "timestamps": ["00:00", "01:00", "02:00", ...]
    }
}
```

### 6. 获取威胁分布

**接口地址**: `GET /dashboard/threat-distribution`

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "total": 189,
        "distribution": [
            { "name": "命令注入", "value": 66, "percentage": 34.9 },
            { "name": "权限提升", "value": 47, "percentage": 24.9 },
            { "name": "数据泄露", "value": 38, "percentage": 20.1 },
            { "name": "XSS攻击", "value": 28, "percentage": 14.8 },
            { "name": "其他", "value": 10, "percentage": 5.3 }
        ]
    }
}
```

### 7. 获取安全态势

**接口地址**: `GET /dashboard/security-posture`

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "dimensions": [
            { "name": "命令注入防护", "value": 95, "max": 100 },
            { "name": "权限控制", "value": 98, "max": 100 },
            { "name": "数据加密", "value": 92, "max": 100 },
            { "name": "访问审计", "value": 96, "max": 100 },
            { "name": "异常检测", "value": 94, "max": 100 },
            { "name": "应急响应", "value": 90, "max": 100 }
        ],
        "overallScore": 94.2
    }
}
```

## 🔍 实时监控接口

### 8. 获取系统资源

**接口地址**: `GET /monitor/resources`

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "cpu": {
            "usage": 45.6,
            "cores": 8,
            "temperature": 56
        },
        "memory": {
            "used": 6871,
            "total": 16384,
            "percentage": 41.9
        },
        "network": {
            "inbound": 125.6,
            "outbound": 89.3,
            "unit": "MB/s"
        },
        "timestamp": 1709280195000
    }
}
```

### 9. 事件流（WebSocket）

**接口地址**: `WS /monitor/events/stream`

**连接方式**:
```javascript
const ws = new WebSocket('wss://api.agent-security.com/v1/monitor/events/stream?token=xxx');

ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    console.log(data);
};
```

**消息格式**:
```json
{
    "type": "event",
    "data": {
        "id": "evt_1234567890",
        "eventType": "block",
        "level": "warning",
        "message": "成功拦截命令注入尝试",
        "source": "agent-bot-01",
        "details": {
            "attackType": "命令注入",
            "payload": "rm -rf /",
            "blocker": "AI检测引擎"
        },
        "timestamp": 1709280195000
    }
}
```

**事件类型**:
| 类型 | 说明 |
|------|------|
| block | 拦截事件 |
| warning | 警告事件 |
| info | 信息事件 |
| error | 错误事件 |

### 10. 获取事件历史

**接口地址**: `GET /monitor/events`

**查询参数**:
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | integer | 否 | 页码，默认1 |
| size | integer | 否 | 每页数量，默认20，最大100 |
| type | string | 否 | 事件类型过滤 |
| level | string | 否 | 级别过滤：info/warning/error |
| startTime | integer | 否 | 开始时间戳 |
| endTime | integer | 否 | 结束时间戳 |

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "total": 1523,
        "page": 1,
        "size": 20,
        "list": [
            {
                "id": "evt_1234567890",
                "eventType": "block",
                "level": "warning",
                "message": "成功拦截命令注入尝试",
                "source": "agent-bot-01",
                "timestamp": 1709280195000
            }
            // ...更多事件
        ]
    }
}
```

## 🚨 威胁管理接口

### 11. 获取威胁列表

**接口地址**: `GET /threats/list`

**查询参数**:
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| page | integer | 否 | 页码，默认1 |
| size | integer | 否 | 每页数量，默认10 |
| level | string | 否 | 威胁等级：high/medium/low |
| status | string | 否 | 处理状态：pending/handled/ignored |

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "total": 189,
        "page": 1,
        "size": 10,
        "list": [
            {
                "id": "thr_001",
                "type": "命令注入攻击",
                "level": "high",
                "count": 35,
                "status": "handled",
                "description": "检测到多次尝试执行系统命令的行为",
                "lastOccurred": 1709280195000,
                "affectedAgents": ["agent-bot-01", "agent-bot-05"],
                "suggestions": [
                    "加强输入验证",
                    "启用命令白名单",
                    "提升日志审计级别"
                ]
            }
            // ...更多威胁
        ]
    }
}
```

### 12. 获取威胁详情

**接口地址**: `GET /threats/{id}`

**路径参数**:
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | string | 是 | 威胁ID |

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "id": "thr_001",
        "type": "命令注入攻击",
        "level": "high",
        "status": "handled",
        "description": "检测到多次尝试执行系统命令的行为",
        "timeline": [
            {
                "time": 1709280195000,
                "event": "首次检测到攻击",
                "details": "来自IP: 192.168.1.100"
            },
            {
                "time": 1709280256000,
                "event": "自动拦截成功",
                "details": "已阻止命令执行"
            }
        ],
        "attackSamples": [
            {
                "payload": "'; DROP TABLE users; --",
                "timestamp": 1709280195000,
                "blocked": true
            }
        ],
        "affectedAgents": [
            {
                "id": "agent-bot-01",
                "name": "客服机器人",
                "attackCount": 15
            }
        ],
        "mitigation": {
            "autoBlocked": 35,
            "manualReview": 0,
            "falsePositive": 0
        }
    }
}
```

### 13. 更新威胁状态

**接口地址**: `PUT /threats/{id}/status`

**请求体**:
```json
{
    "status": "ignored",
    "reason": "误报，已确认为正常行为",
    "operator": "admin"
}
```

**响应示例**:
```json
{
    "code": 200,
    "message": "状态更新成功",
    "data": null
}
```

## 📈 数据分析接口

### 14. 获取拦截统计

**接口地址**: `GET /analysis/block-stats`

**查询参数**:
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| range | string | 否 | 统计范围：7d/30d/90d |

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "range": "7d",
        "total": 1234,
        "byType": [
            { "type": "命令注入", "count": 456, "percentage": 36.9 },
            { "type": "权限提升", "count": 321, "percentage": 26.0 },
            { "type": "XSS攻击", "count": 234, "percentage": 19.0 },
            { "type": "SQL注入", "count": 145, "percentage": 11.8 },
            { "type": "CSRF", "count": 78, "percentage": 6.3 }
        ],
        "trendComparison": "+15.6%"
    }
}
```

### 15. 导出数据

**接口地址**: `POST /analysis/export`

**请求体**:
```json
{
    "dataType": "threats",
    "format": "csv",
    "filters": {
        "startDate": "2024-02-01",
        "endDate": "2024-02-29",
        "level": "high"
    },
    "fields": ["id", "type", "level", "count", "timestamp"]
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| dataType | string | 数据类型：threats/events/metrics |
| format | string | 导出格式：csv/json/excel |
| filters | object | 筛选条件 |
| fields | array | 导出字段 |

**响应示例**:
```json
{
    "code": 200,
    "message": "导出任务已创建",
    "data": {
        "taskId": "export_1234567890",
        "estimatedTime": 30,
        "downloadUrl": "https://api.agent-security.com/v1/exports/export_1234567890"
    }
}
```

### 16. 自定义分析

**接口地址**: `POST /analysis/custom`

**请求体**:
```json
{
    "dimensions": ["type", "level"],
    "metrics": ["count", "avg_response_time"],
    "filters": {
        "startDate": "2024-02-01",
        "endDate": "2024-02-29"
    },
    "groupBy": "day",
    "orderBy": "count",
    "order": "desc",
    "limit": 100
}
```

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "columns": ["date", "type", "level", "count", "avg_response_time"],
        "rows": [
            ["2024-02-01", "命令注入", "high", 45, 125.6],
            ["2024-02-01", "权限提升", "medium", 32, 98.3],
            // ...
        ],
        "summary": {
            "totalRows": 856,
            "totalCount": 12345,
            "avgResponseTime": 102.4
        }
    }
}
```

## 📋 报告管理接口

### 17. 获取报告列表

**接口地址**: `GET /reports/list`

**查询参数**:
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | string | 否 | 报告类型：daily/weekly/monthly/custom |
| page | integer | 否 | 页码 |
| size | integer | 否 | 每页数量 |

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "total": 128,
        "list": [
            {
                "id": "rpt_20240301",
                "title": "今日安全报告",
                "type": "daily",
                "date": "2024-03-01",
                "size": 25600,
                "format": "pdf",
                "status": "completed",
                "createdAt": 1709280195000,
                "downloadUrl": "https://cdn.example.com/reports/rpt_20240301.pdf"
            }
            // ...
        ]
    }
}
```

### 18. 生成报告

**接口地址**: `POST /reports/generate`

**请求体**:
```json
{
    "type": "custom",
    "title": "Q1安全态势分析报告",
    "dateRange": {
        "start": "2024-01-01",
        "end": "2024-03-31"
    },
    "sections": [
        "summary",
        "threat_analysis",
        "trend_charts",
        "recommendations"
    ],
    "format": "pdf",
    "language": "zh-CN"
}
```

**响应示例**:
```json
{
    "code": 200,
    "message": "报告生成中",
    "data": {
        "taskId": "task_rpt_1234567890",
        "estimatedTime": 60,
        "status": "processing"
    }
}
```

### 19. 下载报告

**接口地址**: `GET /reports/{id}/download`

**响应**: 文件流（PDF/Excel/CSV）

## ⚙️ 系统设置接口

### 20. 获取安全策略

**接口地址**: `GET /settings/security-policies`

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "policies": {
            "autoBlock": {
                "enabled": true,
                "sensitivity": "high",
                "whitelist": ["192.168.1.0/24"]
            },
            "aiDetection": {
                "enabled": true,
                "model": "gpt-4-detection-v2",
                "confidence": 0.85
            },
            "logging": {
                "level": "info",
                "retention": 90,
                "sensitiveData": false
            },
            "alerting": {
                "email": {
                    "enabled": true,
                    "recipients": ["admin@example.com"]
                },
                "webhook": {
                    "enabled": false,
                    "url": ""
                }
            }
        }
    }
}
```

### 21. 更新安全策略

**接口地址**: `PUT /settings/security-policies`

**请求体**:
```json
{
    "policies": {
        "autoBlock": {
            "enabled": true,
            "sensitivity": "medium"
        },
        "aiDetection": {
            "enabled": true
        }
    }
}
```

**响应示例**:
```json
{
    "code": 200,
    "message": "策略更新成功",
    "data": {
        "updatedAt": 1709280195000,
        "updatedBy": "admin"
    }
}
```

### 22. 获取通知列表

**接口地址**: `GET /notifications`

**查询参数**:
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| unread | boolean | 否 | 仅未读 |
| page | integer | 否 | 页码 |
| size | integer | 否 | 每页数量 |

**响应示例**:
```json
{
    "code": 200,
    "data": {
        "unreadCount": 3,
        "total": 256,
        "list": [
            {
                "id": "notif_001",
                "type": "alert",
                "title": "检测到高危攻击",
                "content": "今日00:15检测到命令注入攻击，已自动拦截",
                "level": "high",
                "read": false,
                "createdAt": 1709280195000
            }
            // ...
        ]
    }
}
```

### 23. 标记通知已读

**接口地址**: `PUT /notifications/{id}/read`

**响应示例**:
```json
{
    "code": 200,
    "message": "已标记为已读",
    "data": null
}
```

## 🔄 错误码说明

| 错误码 | 说明 | 处理建议 |
|--------|------|----------|
| 200 | 请求成功 | - |
| 400 | 请求参数错误 | 检查请求参数格式 |
| 401 | 未授权/Token无效 | 重新登录获取Token |
| 403 | 权限不足 | 联系管理员授权 |
| 404 | 资源不存在 | 检查请求路径 |
| 429 | 请求过于频繁 | 降低请求频率 |
| 500 | 服务器内部错误 | 联系技术支持 |
| 503 | 服务暂不可用 | 稍后重试 |

## 📊 速率限制

| 接口类型 | 限制 |
|---------|------|
| 认证接口 | 10次/分钟 |
| 查询接口 | 100次/分钟 |
| 数据导出 | 5次/小时 |
| WebSocket连接 | 5个/用户 |

## 🔔 Webhook通知

当重要安全事件发生时，系统会向配置的Webhook URL发送POST请求。

**请求格式**:
```json
{
    "event": "threat.detected",
    "timestamp": 1709280195000,
    "data": {
        "threatId": "thr_001",
        "type": "命令注入攻击",
        "level": "high",
        "message": "检测到高危命令注入攻击",
        "affectedAgent": "agent-bot-01"
    },
    "signature": "sha256_hash_signature"
}
```

**事件类型**:
- `threat.detected` - 威胁检测
- `attack.blocked` - 攻击拦截
- `system.alert` - 系统告警
- `policy.violated` - 策略违规

---

**API版本**: v1.0  
**更新日期**: 2024-03-01  
**联系方式**: api-support@agent-security.com
