// ==========================================
// 粒子背景系统
// ==========================================
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 100;
        this.connectionDistance = 150;
        
        this.resize();
        this.init();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }
    
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制粒子
        this.particles.forEach(particle => {
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = 'rgba(0, 217, 255, 0.5)';
            this.ctx.fill();
            
            // 添加发光效果
            this.ctx.shadowBlur = 8;
            this.ctx.shadowColor = 'rgba(0, 217, 255, 0.8)';
        });
        
        // 绘制连接线
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < this.connectionDistance) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    const opacity = (1 - distance / this.connectionDistance) * 0.25;
                    this.ctx.strokeStyle = `rgba(0, 217, 255, ${opacity})`;
                    this.ctx.lineWidth = 0.8;
                    this.ctx.stroke();
                }
            }
        }
        
        this.ctx.shadowBlur = 0;
    }
    
    update() {
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // 边界检测
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.vx *= -1;
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.vy *= -1;
            }
            
            // 保持在边界内
            particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
            particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));
        });
    }
    
    animate() {
        this.draw();
        this.update();
        requestAnimationFrame(() => this.animate());
    }
}

// ==========================================
// 数字动画
// ==========================================
function animateNumber(element, target, duration = 2000, decimals = 0) {
    const start = parseFloat(element.textContent) || 0;
    const increment = (target - start) / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = current.toFixed(decimals);
    }, 16);
}

// ==========================================
// 时间显示
// ==========================================
function updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const timeString = `${hours}:${minutes}:${seconds}`;
    
    const timeDisplay = document.getElementById('time-display');
    if (timeDisplay) {
        timeDisplay.textContent = timeString;
    }
}

// ==========================================
// 威胁分布图表
// ==========================================
function initThreatChart() {
    const chart = echarts.init(document.getElementById('threat-chart'));
    
    const option = {
        backgroundColor: 'transparent',
        title: {
            show: false
        },
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c} ({d}%)',
            backgroundColor: 'rgba(0, 20, 40, 0.9)',
            borderColor: '#00f2ff',
            borderWidth: 1,
            textStyle: {
                color: '#00f2ff'
            }
        },
        legend: {
            bottom: '5%',
            left: 'center',
            textStyle: {
                color: '#6b9dbd',
                fontSize: 12
            },
            itemWidth: 12,
            itemHeight: 12
        },
        series: [{
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 5,
                borderColor: '#000814',
                borderWidth: 2
            },
            label: {
                show: true,
                position: 'outside',
                formatter: '{b}\n{d}%',
                color: '#00f2ff',
                fontSize: 11
            },
            emphasis: {
                label: {
                    show: true,
                    fontSize: 14,
                    fontWeight: 'bold'
                },
                itemStyle: {
                    shadowBlur: 20,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 242, 255, 0.5)'
                }
            },
            labelLine: {
                show: true,
                lineStyle: {
                    color: '#00f2ff'
                }
            },
            data: [
                { value: 35, name: '命令注入', itemStyle: { color: '#ff0055' } },
                { value: 25, name: '权限提升', itemStyle: { color: '#ff9500' } },
                { value: 20, name: '数据泄露', itemStyle: { color: '#a855f7' } },
                { value: 15, name: 'XSS攻击', itemStyle: { color: '#0080ff' } },
                { value: 5, name: '其他威胁', itemStyle: { color: '#00ff88' } }
            ]
        }]
    };
    
    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
    
    // 自动高亮效果
    let currentIndex = 0;
    setInterval(() => {
        chart.dispatchAction({
            type: 'downplay',
            seriesIndex: 0,
            dataIndex: currentIndex
        });
        currentIndex = (currentIndex + 1) % 5;
        chart.dispatchAction({
            type: 'highlight',
            seriesIndex: 0,
            dataIndex: currentIndex
        });
    }, 3000);
}

// ==========================================
// 3D雷达图
// ==========================================
function init3DRadarChart() {
    const chart = echarts.init(document.getElementById('radar-chart'));
    
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            show: true,
            backgroundColor: 'rgba(0, 20, 40, 0.9)',
            borderColor: '#00f2ff',
            borderWidth: 1,
            textStyle: {
                color: '#00f2ff'
            }
        },
        radar: {
            indicator: [
                { name: '注入防护', max: 100 },
                { name: '权限控制', max: 100 },
                { name: '数据加密', max: 100 },
                { name: '访问监控', max: 100 },
                { name: '异常检测', max: 100 },
                { name: '日志审计', max: 100 }
            ],
            center: ['50%', '50%'],
            radius: '65%',
            startAngle: 90,
            splitNumber: 4,
            shape: 'polygon',
            name: {
                formatter: '{value}',
                textStyle: {
                    color: '#00f2ff',
                    fontSize: 13,
                    fontWeight: 600
                }
            },
            splitArea: {
                areaStyle: {
                    color: ['rgba(0, 242, 255, 0.05)', 'rgba(0, 242, 255, 0.1)'],
                    shadowColor: 'rgba(0, 242, 255, 0.3)',
                    shadowBlur: 10
                }
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(0, 242, 255, 0.5)'
                }
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(0, 242, 255, 0.3)'
                }
            }
        },
        series: [{
            type: 'radar',
            symbol: 'circle',
            symbolSize: 8,
            lineStyle: {
                color: '#00f2ff',
                width: 3
            },
            itemStyle: {
                color: '#00f2ff',
                borderColor: '#00f2ff',
                borderWidth: 2,
                shadowBlur: 10,
                shadowColor: 'rgba(0, 242, 255, 0.5)'
            },
            areaStyle: {
                color: 'rgba(0, 242, 255, 0.3)'
            },
            data: [{
                value: [95, 92, 88, 90, 85, 87],
                name: '安全指标'
            }]
        }]
    };
    
    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
    
    // 动态更新数据
    setInterval(() => {
        const newData = [
            Math.floor(Math.random() * 10 + 90),
            Math.floor(Math.random() * 10 + 88),
            Math.floor(Math.random() * 10 + 85),
            Math.floor(Math.random() * 10 + 87),
            Math.floor(Math.random() * 10 + 82),
            Math.floor(Math.random() * 10 + 84)
        ];
        chart.setOption({
            series: [{
                data: [{ value: newData, name: '安全指标' }]
            }]
        });
    }, 5000);
}

// ==========================================
// 24小时威胁趋势图
// ==========================================
function initTrendChart() {
    const chart = echarts.init(document.getElementById('trend-chart'));
    
    const hours = [];
    const normalData = [];
    const warningData = [];
    const dangerData = [];
    
    for (let i = 0; i < 24; i++) {
        hours.push(`${String(i).padStart(2, '0')}:00`);
        normalData.push(Math.floor(Math.random() * 50 + 100));
        warningData.push(Math.floor(Math.random() * 30 + 20));
        dangerData.push(Math.floor(Math.random() * 15 + 5));
    }
    
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
                lineStyle: {
                    color: '#00f2ff'
                }
            },
            backgroundColor: 'rgba(0, 20, 40, 0.9)',
            borderColor: '#00f2ff',
            borderWidth: 1,
            textStyle: {
                color: '#00f2ff'
            }
        },
        legend: {
            data: ['正常请求', '警告事件', '危险事件'],
            top: '5%',
            textStyle: {
                color: '#6b9dbd',
                fontSize: 12
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '15%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: hours,
            axisLine: {
                lineStyle: {
                    color: 'rgba(0, 242, 255, 0.3)'
                }
            },
            axisLabel: {
                color: '#6b9dbd',
                fontSize: 10
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: 'rgba(0, 242, 255, 0.3)'
                }
            },
            axisLabel: {
                color: '#6b9dbd',
                fontSize: 10
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(0, 242, 255, 0.1)'
                }
            }
        },
        series: [
            {
                name: '正常请求',
                type: 'line',
                smooth: true,
                symbol: 'none',
                lineStyle: {
                    color: '#00ff88',
                    width: 2
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0,
                            color: 'rgba(0, 255, 136, 0.3)'
                        }, {
                            offset: 1,
                            color: 'rgba(0, 255, 136, 0.05)'
                        }]
                    }
                },
                data: normalData
            },
            {
                name: '警告事件',
                type: 'line',
                smooth: true,
                symbol: 'none',
                lineStyle: {
                    color: '#ff9500',
                    width: 2
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0,
                            color: 'rgba(255, 149, 0, 0.3)'
                        }, {
                            offset: 1,
                            color: 'rgba(255, 149, 0, 0.05)'
                        }]
                    }
                },
                data: warningData
            },
            {
                name: '危险事件',
                type: 'line',
                smooth: true,
                symbol: 'none',
                lineStyle: {
                    color: '#ff0055',
                    width: 2
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0,
                            color: 'rgba(255, 0, 85, 0.3)'
                        }, {
                            offset: 1,
                            color: 'rgba(255, 0, 85, 0.05)'
                        }]
                    }
                },
                data: dangerData
            }
        ]
    };
    
    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// ==========================================
// 拦截统计图表
// ==========================================
function initBlockChart() {
    const chart = echarts.init(document.getElementById('block-chart'));
    
    const categories = ['注入攻击', 'XSS', '权限滥用', '数据泄露', 'SQL注入'];
    const data = [156, 89, 67, 45, 34];
    
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: 'rgba(0, 20, 40, 0.9)',
            borderColor: '#00f2ff',
            borderWidth: 1,
            textStyle: {
                color: '#00f2ff'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '10%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: categories,
            axisLine: {
                lineStyle: {
                    color: 'rgba(0, 242, 255, 0.3)'
                }
            },
            axisLabel: {
                color: '#6b9dbd',
                fontSize: 10,
                rotate: 15
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: 'rgba(0, 242, 255, 0.3)'
                }
            },
            axisLabel: {
                color: '#6b9dbd',
                fontSize: 10
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(0, 242, 255, 0.1)'
                }
            }
        },
        series: [{
            type: 'bar',
            data: data.map((value, index) => ({
                value: value,
                itemStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0,
                            color: ['#ff0055', '#ff9500', '#a855f7', '#0080ff', '#00ff88'][index]
                        }, {
                            offset: 1,
                            color: 'rgba(0, 242, 255, 0.2)'
                        }]
                    },
                    borderRadius: [5, 5, 0, 0]
                }
            })),
            barWidth: '50%',
            emphasis: {
                itemStyle: {
                    shadowBlur: 20,
                    shadowColor: 'rgba(0, 242, 255, 0.5)'
                }
            }
        }]
    };
    
    chart.setOption(option);
    window.addEventListener('resize', () => chart.resize());
}

// ==========================================
// 更新监控条
// ==========================================
function updateMonitorBars() {
    const bars = [
        { id: 'cpu-bar', min: 60, max: 80 },
        { id: 'memory-bar', min: 70, max: 85 },
        { id: 'network-bar', min: 50, max: 90 },
        { id: 'disk-bar', min: 40, max: 70 }
    ];
    
    bars.forEach(bar => {
        const element = document.getElementById(bar.id);
        const value = Math.floor(Math.random() * (bar.max - bar.min) + bar.min);
        element.style.width = value + '%';
        element.parentElement.nextElementSibling.textContent = value + '%';
    });
}

// ==========================================
// 更新事件列表
// ==========================================
function updateEventList() {
    const events = [
        { time: '14:35', title: '命令注入攻击', desc: '检测到可疑命令执行', level: 'high' },
        { time: '14:28', title: '权限提升尝试', desc: '检测到权限升级请求', level: 'high' },
        { time: '14:15', title: '异常访问行为', desc: '检测到异常API调用', level: 'medium' },
        { time: '14:02', title: '敏感数据访问', desc: '检测到敏感信息查询', level: 'medium' },
        { time: '13:58', title: '多次失败登录', desc: '检测到暴力破解尝试', level: 'low' },
        { time: '13:45', title: 'XSS攻击尝试', desc: '检测到脚本注入行为', level: 'medium' }
    ];
    
    const eventListContainer = document.querySelector('.event-list');
    if (!eventListContainer) return;
    
    // 随机选择4个事件
    const selectedEvents = events.sort(() => 0.5 - Math.random()).slice(0, 4);
    
    eventListContainer.innerHTML = selectedEvents.map(event => `
        <div class="event-item" data-level="${event.level}">
            <div class="event-time">${event.time}</div>
            <div class="event-content">
                <div class="event-title">${event.title}</div>
                <div class="event-desc">${event.desc}</div>
            </div>
            <div class="event-level ${event.level}">
                ${event.level === 'high' ? '高危' : event.level === 'medium' ? '中危' : '低危'}
            </div>
        </div>
    `).join('');
}

// ==========================================
// 更新核心指标
// ==========================================
function updateMetrics() {
    const metrics = [
        { id: 'total-requests', value: Math.floor(Math.random() * 1000 + 5000) },
        { id: 'blocked-attacks', value: Math.floor(Math.random() * 50 + 150) },
        { id: 'protected-agents', value: Math.floor(Math.random() * 20 + 80) }
    ];
    
    metrics.forEach(metric => {
        const element = document.getElementById(metric.id);
        if (element) {
            animateNumber(element, metric.value, 2000, 0);
        }
    });
}

// ==========================================
// 更新安全评分
// ==========================================
function updateSecurityScore() {
    const scoreElement = document.getElementById('security-score');
    if (scoreElement) {
        const score = Math.floor(Math.random() * 5 + 93);
        animateNumber(scoreElement, score, 2000, 0);
    }
}

// ==========================================
// 初始化
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // 初始化粒子系统
    const particleSystem = new ParticleSystem('particles-canvas');
    particleSystem.animate();
    
    // 初始化时间显示
    updateTime();
    setInterval(updateTime, 1000);
    
    // 初始化图表
    setTimeout(() => {
        initThreatChart();
        init3DRadarChart();
        initTrendChart();
        initBlockChart();
    }, 100);
    
    // 初始化数据
    updateMetrics();
    updateSecurityScore();
    updateMonitorBars();
    updateEventList();
    
    // 定期更新数据
    setInterval(() => {
        updateMonitorBars();
        updateEventList();
    }, 8000);
    
    // 定期更新指标
    setInterval(() => {
        updateMetrics();
        updateSecurityScore();
    }, 15000);
    
    console.log('智能体安全防护平台 - 数据可视化大屏已启动');
});
