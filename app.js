/* ==========================================================================
   CozyBoard - 温馨手账风待办与灵感看板主业务逻辑
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 🌸 1. 基础配置与打气寄语 (Header & Quotes)
    // ==========================================================================
    
    // 初始化日期与星期
    const updateDateTime = () => {
        const dateElement = document.getElementById('current-date');
        const dayElement = document.getElementById('current-day');
        
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const date = String(now.getDate()).padStart(2, '0');
        const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
        
        dateElement.textContent = `${year}年${month}月${date}日`;
        dayElement.textContent = days[now.getDay()];
    };
    
    updateDateTime();

    // 治愈系心情签与小图标随机组合
    const vibes = [
        "元气满满 🍓", "温柔治愈 🍼", "心怀浪漫 🌸", 
        "悠闲自得 🛋️", "闪闪发光 ✨", "专注思考 📚"
    ];
    const vibeTag = document.querySelector('.vibe-tag');
    const vibeText = document.getElementById('vibe-text');
    vibeTag.addEventListener('click', () => {
        const currentVibe = vibeText.textContent;
        let newVibe = currentVibe;
        while(newVibe === currentVibe) {
            newVibe = vibes[Math.floor(Math.random() * vibes.length)];
        }
        vibeText.textContent = newVibe;
        
        // 触发一个小气泡缩放动画
        vibeTag.style.transform = "scale(1.1) rotate(2deg)";
        setTimeout(() => { vibeTag.style.transform = ""; }, 250);
        
        // 换心情同时也会掉花瓣哦！
        startFlowerConfetti(25);
    });

    // 暖心寄语数据库
    const quotes = [
        { text: "生活并不需要每天都完美，只要今天比昨天多了一点小确幸就好。", author: "暖心树洞" },
        { text: "慢慢来，花朵也是需要时间才能绽放的。你今天已经走得很远啦！🌱", author: "时光信箱" },
        { text: "今天也要好好吃饭，按时睡觉，对镜子里的自己比个心吧！🍨", author: "治愈星人" },
        { text: "生活晴朗，万物可爱。按下浮躁，今天也会是收获满满的一天！🍓", author: "元气日报" },
        { text: "把手头的小事做好，生活就会在不知不觉中变得明亮起来。✨", author: "灵感手札" },
        { text: "给自己放个慢放键，去吹吹晚风，听听温柔的雨，感受世界的心跳。🍃", author: "自然低语" },
        { text: "你不需要无所不能，每天进步一点点，就是对生活最好的告白。☀️", author: "阳光日记" },
        { text: "在累的时候记得抱抱自己，你已经是超级优秀的小宇宙啦。🛋️", author: "太空小站" }
    ];

    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const btnRefreshQuote = document.getElementById('btn-refresh-quote');

    const refreshQuote = () => {
        const currentIndex = quotes.findIndex(q => q.text === quoteText.textContent);
        let nextIndex = currentIndex;
        while (nextIndex === currentIndex || nextIndex === -1) {
            nextIndex = Math.floor(Math.random() * quotes.length);
        }
        
        // 切换淡入淡出动画效果
        quoteText.style.opacity = 0;
        quoteAuthor.style.opacity = 0;
        
        setTimeout(() => {
            quoteText.textContent = quotes[nextIndex].text;
            quoteAuthor.textContent = `—— ${quotes[nextIndex].author}`;
            quoteText.style.opacity = 1;
            quoteAuthor.style.opacity = 1;
        }, 300);
    };
    
    // 初始化时随机一个
    refreshQuote();
    btnRefreshQuote.addEventListener('click', refreshQuote);


    // ==========================================================================
    // 🌿 2. 动态幼苗生长系统 (Seedling Growth Engine)
    // ==========================================================================
    
    // 5个生长阶段的精美 SVG
    const seedlingSVGs = {
        // 0%: 泥土里的种子
        seed: `
            <svg class="seedling-svg pulse-glow" viewBox="0 0 100 100">
                <path d="M20,62 L80,62 L72,85 L28,85 Z" fill="#EAD5C3" stroke="#4E3629" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M18,62 Q50,57 82,62 L80,65 L20,65 Z" fill="#917A63" stroke="#4E3629" stroke-width="2.5"/>
                <ellipse cx="50" cy="58" rx="7" ry="4" fill="#CBB8A1" stroke="#4E3629" stroke-width="2"/>
                <circle cx="50" cy="58" r="12" stroke="#FFF3CD" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/>
            </svg>
        `,
        // 1%-33%: 刚探头的小嫩叶
        sprout: `
            <svg class="seedling-svg" viewBox="0 0 100 100">
                <path d="M20,62 L80,62 L72,85 L28,85 Z" fill="#EAD5C3" stroke="#4E3629" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M18,62 Q50,57 82,62 L80,65 L20,65 Z" fill="#917A63" stroke="#4E3629" stroke-width="2.5"/>
                <!-- 娇嫩根茎 -->
                <path d="M50,60 Q50,45 47,40" fill="none" stroke="#4E3629" stroke-width="2.5" stroke-linecap="round"/>
                <!-- 小芽瓣 -->
                <path d="M47,40 Q40,32 46,28 Q52,32 47,40" fill="#CCE3DE" stroke="#4E3629" stroke-width="2"/>
                <!-- 闪烁星光 -->
                <path d="M60,35 L62,38 L65,39 L62,40 L60,43 L58,40 L55,39 L58,38 Z" fill="#FFEBB4"/>
            </svg>
        `,
        // 34%-66%: 两片舒展的绿叶
        plant: `
            <svg class="seedling-svg" viewBox="0 0 100 100">
                <path d="M20,62 L80,62 L72,85 L28,85 Z" fill="#EAD5C3" stroke="#4E3629" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M18,62 Q50,57 82,62 L80,65 L20,65 Z" fill="#917A63" stroke="#4E3629" stroke-width="2.5"/>
                <!-- 茁壮根茎 -->
                <path d="M50,60 Q52,42 50,30" fill="none" stroke="#4E3629" stroke-width="3" stroke-linecap="round"/>
                <!-- 左叶 -->
                <path d="M50,42 Q30,30 36,24 Q48,26 50,42" fill="#A3C9A8" stroke="#4E3629" stroke-width="2.2" stroke-linejoin="round"/>
                <!-- 右叶 -->
                <path d="M50,35 Q68,26 72,22 Q66,35 50,35" fill="#CCE3DE" stroke="#4E3629" stroke-width="2.2" stroke-linejoin="round"/>
            </svg>
        `,
        // 67%-99%: 探出红色花骨朵
        bud: `
            <svg class="seedling-svg" viewBox="0 0 100 100">
                <path d="M20,62 L80,62 L72,85 L28,85 Z" fill="#EAD5C3" stroke="#4E3629" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M18,62 Q50,57 82,62 L80,65 L20,65 Z" fill="#917A63" stroke="#4E3629" stroke-width="2.5"/>
                <!-- 根茎 -->
                <path d="M50,60 Q54,42 50,22" fill="none" stroke="#4E3629" stroke-width="3.2" stroke-linecap="round"/>
                <!-- 叶子 -->
                <path d="M52,48 Q35,38 40,34 Q50,38 52,48" fill="#A3C9A8" stroke="#4E3629" stroke-width="2"/>
                <path d="M51,38 Q65,30 68,34 Q58,42 51,38" fill="#A3C9A8" stroke="#4E3629" stroke-width="2"/>
                <!-- 花骨朵 -->
                <path d="M50,22 C44,14 47,8 50,8 C53,8 56,14 50,22 Z" fill="#FFCCD5" stroke="#4E3629" stroke-width="2.2"/>
                <!-- 花萼 -->
                <path d="M46,22 Q50,18 54,22 C53,24 47,24 46,22 Z" fill="#A3C9A8" stroke="#4E3629" stroke-width="1.8"/>
            </svg>
        `,
        // 100%: 灿烂盛开的带笑脸粉红小花 🌸
        flower: `
            <svg class="seedling-svg" viewBox="0 0 100 100">
                <path d="M20,62 L80,62 L72,85 L28,85 Z" fill="#EAD5C3" stroke="#4E3629" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M18,62 Q50,57 82,62 L80,65 L20,65 Z" fill="#917A63" stroke="#4E3629" stroke-width="2.5"/>
                <!-- 粗壮花茎 -->
                <path d="M50,60 C52,45 48,34 50,26" fill="none" stroke="#4E3629" stroke-width="3.5" stroke-linecap="round"/>
                <!-- 两片健康大绿叶 -->
                <path d="M49,46 Q32,38 36,34 Q45,38 49,46" fill="#A3C9A8" stroke="#4E3629" stroke-width="2"/>
                <path d="M50,38 Q66,32 68,36 Q58,42 50,38" fill="#A3C9A8" stroke="#4E3629" stroke-width="2"/>
                
                <!-- 🌸 盛开的花瓣群 -->
                <!-- 后排花瓣 -->
                <circle cx="50" cy="14" r="9" fill="#FF9EAF" stroke="#4E3629" stroke-width="2"/>
                <circle cx="39" cy="22" r="9" fill="#FF9EAF" stroke="#4E3629" stroke-width="2"/>
                <circle cx="61" cy="22" r="9" fill="#FF9EAF" stroke="#4E3629" stroke-width="2"/>
                <!-- 前排花瓣 -->
                <circle cx="43" cy="11" r="9" fill="#FFCCD5" stroke="#4E3629" stroke-width="2"/>
                <circle cx="57" cy="11" r="9" fill="#FFCCD5" stroke="#4E3629" stroke-width="2"/>
                <circle cx="64" cy="18" r="9" fill="#FFCCD5" stroke="#4E3629" stroke-width="2"/>
                <circle cx="36" cy="18" r="9" fill="#FFCCD5" stroke="#4E3629" stroke-width="2"/>
                <circle cx="50" cy="25" r="9" fill="#FFCCD5" stroke="#4E3629" stroke-width="2"/>
                
                <!-- 花蕊核心 (黄油黄) -->
                <circle cx="50" cy="18" r="9.5" fill="#FFEBB4" stroke="#4E3629" stroke-width="2"/>
                
                <!-- 😊 治愈系可爱笑脸 -->
                <circle cx="47" cy="16.5" r="1" fill="#4E3629"/>
                <circle cx="53" cy="16.5" r="1" fill="#4E3629"/>
                <path d="M48.5,19 Q50,20.5 51.5,19" fill="none" stroke="#4E3629" stroke-width="1" stroke-linecap="round"/>
                
                <!-- ⭐ 闪闪发光高光 -->
                <path d="M72,10 L74,13 L77,14 L74,15 L72,18 L70,15 L67,14 L70,13 Z" fill="#FFD700"/>
                <path d="M28,8 L29,10 L31,11 L29,12 L28,14 L27,12 L25,11 L27,10 Z" fill="#FFD700"/>
            </svg>
        `,
    };

    const seedlingAvatar = document.getElementById('seedling-avatar');
    const motivationText = document.getElementById('motivation-text');
    const progressRingCircle = document.querySelector('.progress-ring__circle');
    const progressPercentage = document.getElementById('progress-percentage');
    
    // 动态生长状态机
    const updateSeedlingState = (percent) => {
        // 1. 更新环形进度条的 stroke-dashoffset (周长是 2 * PI * r = 2 * 3.14159 * 50 = 314.16)
        const radius = 50;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percent / 100) * circumference;
        progressRingCircle.style.strokeDashoffset = offset;
        
        // 2. 更新百分比文字
        progressPercentage.textContent = `${Math.round(percent)}% 已完成`;
        
        // 3. 核心幼苗形态演变与打气评语
        if (percent === 0) {
            seedlingAvatar.innerHTML = seedlingSVGs.seed;
            motivationText.textContent = "小种子在温暖的泥土里睡觉觉呢，快去完成一个任务唤醒它吧！🌱";
        } else if (percent > 0 && percent <= 33) {
            seedlingAvatar.innerHTML = seedlingSVGs.sprout;
            motivationText.textContent = "哇！种子破土而出啦，长出了一片绿莹莹的嫩芽，好想摸摸它！继续加油呀！✨";
        } else if (percent > 33 && percent <= 66) {
            seedlingAvatar.innerHTML = seedlingSVGs.plant;
            motivationText.textContent = "看！小树苗长高了，长出了两片胖乎乎的大叶子，它正在晒太阳微笑呢！☀️";
        } else if (percent > 66 && percent < 100) {
            seedlingAvatar.innerHTML = seedlingSVGs.bud;
            motivationText.textContent = "天哪！花朵枝头探出了一个粉红饱满的花骨朵儿，很快就要绽放了，好期待呀！💮";
        } else if (percent === 100) {
            seedlingAvatar.innerHTML = seedlingSVGs.flower;
            motivationText.textContent = "恭喜你！今天的所有任务都圆满实现了！小红花为你灿烂盛开！你超级棒！🌸";
        }
    };


    // ==========================================================================
    // 📝 3. 手账清单系统 (To-Do Log Engine)
    // ==========================================================================
    
    let tasks = JSON.parse(localStorage.getItem('cozy-tasks')) || [];
    
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskCategory = document.getElementById('task-category');
    const taskPriority = document.getElementById('task-priority');
    const todoList = document.getElementById('todo-list');
    const todoEmptyState = document.getElementById('todo-empty-state');
    const taskCount = document.getElementById('task-count');
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    let currentFilter = '全部';
    
    // 计算并同步进度
    const calculateProgress = () => {
        if (tasks.length === 0) {
            updateSeedlingState(0);
            taskCount.textContent = `共 0 项`;
            return;
        }
        const completedCount = tasks.filter(t => t.completed).length;
        const percent = (completedCount / tasks.length) * 100;
        updateSeedlingState(percent);
        taskCount.textContent = `已完成 ${completedCount} / 共 ${tasks.length} 项`;
    };

    // 保存到 LocalStorage
    const saveTasksToStorage = () => {
        localStorage.setItem('cozy-tasks', JSON.stringify(tasks));
    };

    // 渲染待办列表
    const renderTasks = () => {
        todoList.innerHTML = '';
        
        // 过滤
        const filteredTasks = tasks.filter(t => {
            if (currentFilter === '全部') return true;
            return t.category === currentFilter;
        });

        if (filteredTasks.length === 0) {
            todoEmptyState.style.display = 'flex';
        } else {
            todoEmptyState.style.display = 'none';
            
            filteredTasks.forEach(task => {
                const li = document.createElement('li');
                // 如果未完成、有限时，且时间已经归零，添加 timer-expired 类
                const isExpired = !task.completed && task.duration > 0 && (task.timeLeft === 0 || task.timerExpired);
                li.className = `todo-item ${task.completed ? 'completed' : ''} ${isExpired ? 'timer-expired' : ''}`;
                li.dataset.id = task.id;
                
                // 渲染倒计时标签 HTML
                let timerTagHtml = '';
                if (task.duration > 0) {
                    if (task.completed) {
                        timerTagHtml = `<span class="task-timer-countdown finished">⏱️ 已完成</span>`;
                    } else if (task.timeLeft > 0) {
                        timerTagHtml = `<span class="task-timer-countdown">⏱️ ${formatTime(task.timeLeft)}</span>`;
                    } else {
                        timerTagHtml = `<span class="task-timer-countdown expired">⏰ 时间到啦！</span>`;
                    }
                }

                li.innerHTML = `
                    <div class="todo-item-left">
                        <label class="todo-checkbox-wrapper">
                            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                            <span class="checkbox-custom"></span>
                        </label>
                        <div class="todo-text-group">
                            <span class="todo-text">${escapeHtml(task.title)}</span>
                            <div class="todo-badges">
                                <span class="badge category">🌸 ${task.category}</span>
                                <span class="badge priority-${task.priority}">${getPriorityEmoji(task.priority)} ${task.priority}</span>
                                ${timerTagHtml}
                            </div>
                        </div>
                    </div>
                    <button class="btn-delete-todo" title="擦掉这项待办">
                        <svg viewBox="0 0 24 24" width="16" height="16">
                            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
                        </svg>
                    </button>
                `;
                
                // 绑定复选框事件
                const checkbox = li.querySelector('.task-checkbox');
                checkbox.addEventListener('change', (e) => {
                    toggleTaskComplete(task.id, e.target.checked);
                });
                
                // 绑定删除按钮事件
                const btnDelete = li.querySelector('.btn-delete-todo');
                btnDelete.addEventListener('click', () => {
                    deleteTask(task.id, li);
                });
                
                todoList.appendChild(li);
            });
        }
        
        calculateProgress();
    };

    // 添加任务
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = taskInput.value.trim();
        if (!title) return;
        
        const timerLimitSelect = document.getElementById('task-timer-limit');
        const durationSeconds = timerLimitSelect ? parseInt(timerLimitSelect.value, 10) : 0;
        
        const newTask = {
            id: Date.now().toString(),
            title: title,
            category: taskCategory.value,
            priority: taskPriority.value,
            completed: false,
            duration: durationSeconds,
            timeLeft: durationSeconds,
            timerExpired: false
        };
        
        tasks.push(newTask);
        saveTasksToStorage();
        renderTasks();
        
        taskInput.value = '';
        if (timerLimitSelect) timerLimitSelect.value = "0"; // 重置为不限时
        
        // 浮动按钮轻微按压弹性特效
        const btnAdd = document.querySelector('.btn-add-task');
        btnAdd.style.transform = "scale(0.95)";
        setTimeout(() => { btnAdd.style.transform = ""; }, 150);
        
        // 如果设定了倒计时，小小的下一场樱花碎屑作为开启倒计时的欢迎！
        if (durationSeconds > 0) {
            startFlowerConfetti(15);
        }
    });

    // 勾选/取消勾选任务
    const toggleTaskComplete = (id, isCompleted) => {
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = isCompleted;
            saveTasksToStorage();
            
            // 找到元素并添加过渡类
            const li = todoList.querySelector(`[data-id="${id}"]`);
            if (li) {
                if (isCompleted) {
                    li.classList.add('completed');
                    
                    // 🌟 惊喜升级：如果是在限时内【提前完成】，触发更盛大的庆祝反馈！
                    if (task.duration > 0 && task.timeLeft > 0 && !task.timerExpired) {
                        playCozyChime();         // 1. 合成清亮风铃
                        startFlowerConfetti(85);  // 2. 超多花瓣雨！
                        
                        // 3. 幼苗弹出气泡激赏
                        const prevMsg = motivationText.textContent;
                        motivationText.textContent = `✨ 太赞了！你提前完成了限时任务【${task.title}】！简直是效率魔法师！🌸🏆`;
                        setTimeout(() => {
                            motivationText.textContent = prevMsg;
                        }, 8000);
                    } else {
                        // 普通任务或超时任务完成
                        playCozyChime();
                        startFlowerConfetti(45);
                    }
                    
                    // 震动反馈
                    if (navigator.vibrate) navigator.vibrate(10);
                } else {
                    li.classList.remove('completed');
                }
            }
            
            calculateProgress();
            renderTasks(); // 刷新以便更新计时器标签样式为“已完成”
        }
    };

    // 删除任务 (带缩小淡出动效)
    const deleteTask = (id, element) => {
        element.style.transform = "scale(0.8) translateY(-10px)";
        element.style.opacity = "0";
        
        setTimeout(() => {
            tasks = tasks.filter(t => t.id !== id);
            saveTasksToStorage();
            renderTasks();
        }, 300);
    };

    // 过滤器标签页切换
    filterTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            renderTasks();
        });
    });

    // 常用辅助函数
    const getPriorityEmoji = (priority) => {
        if (priority === '重要') return '⭐';
        if (priority === '日常') return '🍀';
        return '🛋️';
    };

    const escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    };


    // ==========================================================================
    // 🎯 4. 拍立得灵感与愿望看板 (Vision Polaroid Board)
    // ==========================================================================
    
    // 默认展示的唯美愿望卡片
    const defaultVisions = [
        { id: 'v1', text: "今年夏天去海边看一次日落 🌊", gradient: 0, achieved: false },
        { id: 'v2', text: "读完 5 本温暖治愈的小说 📖", gradient: 1, achieved: false },
        { id: 'v3', text: "每天喝够 8 杯温开水 🥛", gradient: 2, achieved: true }
    ];

    let visions = JSON.parse(localStorage.getItem('cozy-visions')) || defaultVisions;

    const visionForm = document.getElementById('vision-form');
    const visionInput = document.getElementById('vision-input');
    const visionGrid = document.getElementById('vision-grid');

    const saveVisionsToStorage = () => {
        localStorage.setItem('cozy-visions', JSON.stringify(visions));
    };

    // 渲染拍立得
    const renderVisions = () => {
        visionGrid.innerHTML = '';
        visions.forEach(vision => {
            const div = document.createElement('div');
            div.className = `polaroid-card ${vision.achieved ? 'achieved' : ''}`;
            div.dataset.id = vision.id;
            
            div.innerHTML = `
                <!-- 顶部可爱彩色图钉 -->
                <svg class="polaroid-pin" viewBox="0 0 24 24">
                    <circle cx="12" cy="6" r="5" fill="#FF8A8A" stroke="#4E3629" stroke-width="1.5"/>
                    <rect x="11" y="11" width="2" height="10" rx="1" fill="#737373"/>
                </svg>
                
                <!-- 风景拍立得相框 -->
                <div class="polaroid-photo gradient-${vision.gradient}">
                    <div class="polaroid-sparkles">
                        <svg width="20" height="20" viewBox="0 0 24 24">
                            <path d="M12 3l1.8 5.4L19.2 10.2 13.8 12 12 17.4 10.2 12 4.8 10.2 10.2 8.4z" fill="white" opacity="0.6"/>
                        </svg>
                    </div>
                </div>
                
                ${vision.achieved ? '<span class="achieved-stamp">PASSED!</span>' : ''}
                
                <!-- 底部手写字样 -->
                <div class="polaroid-caption">
                    <span>${escapeHtml(vision.text)}</span>
                </div>
            `;
            
            // 绑定双击实现愿望事件
            div.addEventListener('dblclick', () => {
                toggleVisionAchieved(vision.id);
            });
            
            visionGrid.appendChild(div);
        });
    };

    // 双击标记完成拍立得
    const toggleVisionAchieved = (id) => {
        const vision = visions.find(v => v.id === id);
        if (vision) {
            vision.achieved = !vision.achieved;
            saveVisionsToStorage();
            renderVisions();
            
            if (vision.achieved) {
                // 庆祝掉很多花瓣！
                startFlowerConfetti(80);
            }
        }
    };

    // 新增愿望卡片
    visionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = visionInput.value.trim();
        if (!text) return;
        
        const newVision = {
            id: Date.now().toString(),
            text: text,
            gradient: Math.floor(Math.random() * 4), // 随机 4 种背景色调
            achieved: false
        };
        
        visions.unshift(newVision); // 添加在最前面
        saveVisionsToStorage();
        renderVisions();
        
        visionInput.value = '';
    });


    // ==========================================================================
    // 📌 5. 温暖手写冰箱贴便签 (Cozy Notes Board)
    // ==========================================================================
    
    // 默认展示的便签
    const defaultNotes = [
        { id: 'n1', text: "周末去花市买一束向日葵 🌻", color: 0, rotation: -2 },
        { id: 'n2', text: "今天天气真好，记得多抬头看看天上的云朵 ☁️", color: 1, rotation: 3 }
    ];

    let notes = JSON.parse(localStorage.getItem('cozy-notes')) || defaultNotes;
    
    const btnAddNote = document.getElementById('btn-add-note');
    const notesBoard = document.getElementById('notes-board');

    const saveNotesToStorage = () => {
        localStorage.setItem('cozy-notes', JSON.stringify(notes));
    };

    // 渲染便签
    const renderNotes = () => {
        notesBoard.innerHTML = '';
        
        notes.forEach(note => {
            const div = document.createElement('div');
            div.className = `sticky-note color-${note.color}`;
            div.style.transform = `rotate(${note.rotation}deg)`;
            div.dataset.id = note.id;
            
            div.innerHTML = `
                <!-- 冰箱贴彩色磁铁 -->
                <span class="sticky-magnet"></span>
                
                <!-- 手写便签文本框 -->
                <textarea class="sticky-note-text" maxlength="80" placeholder="写一句心情碎碎念...">${escapeHtml(note.text)}</textarea>
                
                <div class="sticky-note-footer">
                    <span>🍦 Note</span>
                    <button class="btn-delete-note" title="撕掉便签">
                        <svg viewBox="0 0 24 24" width="12" height="12">
                            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
                        </svg>
                    </button>
                </div>
            `;
            
            // 监听文本域修改并保存
            const textarea = div.querySelector('.sticky-note-text');
            textarea.addEventListener('input', (e) => {
                note.text = e.target.value;
                saveNotesToStorage();
            });

            // 撕掉（删除）便签
            const btnDelete = div.querySelector('.btn-delete-note');
            btnDelete.addEventListener('click', () => {
                deleteNote(note.id, div);
            });
            
            notesBoard.appendChild(div);
        });
    };

    // 新建一张随机小卡片
    btnAddNote.addEventListener('click', () => {
        const rotations = [-3, -2, -1, 1, 2, 3];
        const newNote = {
            id: Date.now().toString(),
            text: "",
            color: Math.floor(Math.random() * 4), // 随机 4 种马卡龙奶油色
            rotation: rotations[Math.floor(Math.random() * rotations.length)]
        };
        
        notes.push(newNote);
        saveNotesToStorage();
        renderNotes();
        
        // 自动聚焦新便签的输入框
        const newNoteElement = notesBoard.querySelector(`[data-id="${newNote.id}"]`);
        if (newNoteElement) {
            newNoteElement.querySelector('.sticky-note-text').focus();
        }
    });

    const deleteNote = (id, element) => {
        element.style.transform = "scale(0.8) rotate(15deg)";
        element.style.opacity = 0;
        
        setTimeout(() => {
            notes = notes.filter(n => n.id !== id);
            saveNotesToStorage();
            renderNotes();
        }, 200);
    };


    // ==========================================================================
    // 🌸 6. 樱花瓣雨 Canvas 撒花粒子引擎 (Cherry Blossom Confetti)
    // ==========================================================================
    
    const canvas = document.getElementById('flower-canvas');
    const ctx = canvas.getContext('2d');
    
    let activeConfetti = false;
    let petals = [];
    let animationId = null;

    // 自适应屏幕大小
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 樱花瓣粒子类
    class Petal {
        constructor(isBurst = false) {
            // 是否为勾选待办时触发的屏幕中爆破效果
            if (isBurst) {
                // 爆破粒子产生自屏幕中偏上的位置
                this.x = canvas.width / 2 + (Math.random() * 100 - 50);
                this.y = canvas.height * 0.4 + (Math.random() * 60 - 30);
                // 拥有爆发速度
                const speed = Math.random() * 8 + 4;
                const angle = Math.random() * Math.PI * 2;
                this.vx = Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed - 2; // 轻微向上冲
            } else {
                // 默认自然飘落：产生自屏幕顶部上方
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * -100 - 20;
                this.vx = Math.random() * 2 - 1; // 左右微飘
                this.vy = Math.random() * 2 + 1.5; // 自然下落速度
            }
            
            // 花瓣尺寸 (9px ~ 16px)
            this.size = Math.random() * 7 + 9;
            this.width = this.size;
            this.height = this.size * 0.7;
            
            // 花瓣旋转角度与翻转速度
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 1.5 - 0.75;
            
            // 翻转透视度
            this.flip = Math.random();
            this.flipSpeed = Math.random() * 0.03 + 0.01;
            
            // 漂移振幅
            this.wobble = Math.random() * 100;
            this.wobbleSpeed = Math.random() * 0.02 + 0.01;
            
            // 花瓣生命周期与透明度 (对于爆发粒子用于淡出)
            this.opacity = 1;
            this.isBurst = isBurst;
        }

        update() {
            if (this.isBurst) {
                // 模拟爆破摩擦力，速度逐渐慢下来，并受重力向下
                this.x += this.vx;
                this.y += this.vy;
                this.vx *= 0.95;
                this.vy = (this.vy * 0.95) + 0.15; // 重力影响
                
                // 生存期淡出
                this.opacity -= 0.015;
            } else {
                // 自然飘落物理轨迹
                this.y += this.vy;
                // 利用正弦函数做优雅的左右摆动
                this.wobble += this.wobbleSpeed;
                this.x += this.vx + Math.sin(this.wobble) * 0.5;
                this.opacity -= 0.001; // 非常轻微的淡出
            }
            
            // 旋转与透视翻转
            this.rotation += this.rotationSpeed;
            this.flip += this.flipSpeed;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            
            // 利用 scale 模拟花瓣在三维空间中旋转翻页的纸屑透视感
            ctx.scale(Math.sin(this.flip), 1);
            
            // 绘制带有樱花边缘小缺口的漂亮花瓣 SVG Path 模拟
            ctx.beginPath();
            // 樱花瓣粉红色渐变，带有柔和透明度
            const grad = ctx.createLinearGradient(0, 0, 0, this.height);
            grad.addColorStop(0, `rgba(255, 204, 213, ${this.opacity})`);
            grad.addColorStop(1, `rgba(255, 158, 175, ${this.opacity})`);
            ctx.fillStyle = grad;
            
            // 绘制心形花瓣
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-this.width/2, -this.height/2, -this.width, this.height/2, 0, this.height);
            ctx.bezierCurveTo(this.width, this.height/2, this.width/2, -this.height/2, 0, 0);
            
            ctx.fill();
            ctx.restore();
        }
    }

    // 开启粒子飘落的统一大周期函数
    const startFlowerConfetti = (count = 40) => {
        // 创建粒子
        for (let i = 0; i < count; i++) {
            // 任务完成为爆破 (true)；换心情为半爆破半飘落
            petals.push(new Petal(true));
        }
        
        // 如果粒子没有在循环中，开启循环
        if (!activeConfetti) {
            activeConfetti = true;
            loopConfetti();
        }
    };

    const loopConfetti = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 倒序更新，方便安全删除元素
        for (let i = petals.length - 1; i >= 0; i--) {
            const p = petals[i];
            p.update();
            p.draw();
            
            // 移除条件：超出屏幕或完全透明
            const isOffScreen = p.y > canvas.height + 20 || p.x < -20 || p.x > canvas.width + 20;
            if (isOffScreen || p.opacity <= 0) {
                petals.splice(i, 1);
            }
        }
        
        // 如果粒子全部播放完毕，停止定时帧，避免空耗 CPU
        if (petals.length > 0) {
            animationId = requestAnimationFrame(loopConfetti);
        } else {
            activeConfetti = false;
            cancelAnimationFrame(animationId);
        }
    };


    // ==========================================================================
    // 🎵 6.5. 治愈系合成风铃音效 (Synthesized Chime Sound)
    // ==========================================================================
    const playCozyChime = () => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const audioCtx = new AudioContext();
            
            // 第一声：清亮的高音 (Ab5)
            const osc1 = audioCtx.createOscillator();
            const gain1 = audioCtx.createGain();
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(830.61, audioCtx.currentTime); // Ab5
            gain1.gain.setValueAtTime(0.12, audioCtx.currentTime);
            gain1.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);
            osc1.connect(gain1);
            gain1.connect(audioCtx.destination);
            osc1.start();
            osc1.stop(audioCtx.currentTime + 1.2);

            // 第二声：温馨延时的更高音 (C6)
            setTimeout(() => {
                const osc2 = audioCtx.createOscillator();
                const gain2 = audioCtx.createGain();
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(1046.50, audioCtx.currentTime); // C6
                gain2.gain.setValueAtTime(0.08, audioCtx.currentTime);
                gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.5);
                osc2.connect(gain2);
                gain2.connect(audioCtx.destination);
                osc2.start();
                osc2.stop(audioCtx.currentTime + 1.5);
            }, 120);
        } catch (e) {
            console.log("Audio API is blocked or not supported by browser.");
        }
    };


    // ==========================================================================
    // ⏱️ 6.6. Cozy 专注倒计时逻辑 (Cozy Countdown Timer)
    // ==========================================================================
    let timerInterval = null;
    let timeLeft = 300; // 默认 5 分钟 (300 秒)
    let timerRunning = false;

    const timerClock = document.getElementById('timer-clock');
    const timerStatus = document.getElementById('timer-status');
    const btnTimerStart = document.getElementById('btn-timer-start');
    const btnTimerReset = document.getElementById('btn-timer-reset');
    const presetButtons = document.querySelectorAll('.btn-preset');

    // 格式化时间显示 (秒 -> 分:秒)
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    // 渲染时钟显示
    const updateTimerDisplay = () => {
        timerClock.textContent = formatTime(timeLeft);
    };

    // 预设按钮事件
    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (timerRunning) {
                // 如果正在运行，先停止
                clearInterval(timerInterval);
                timerRunning = false;
                btnTimerStart.textContent = "开始专注 ✨";
            }
            
            presetButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            timeLeft = parseInt(btn.dataset.time, 10);
            updateTimerDisplay();
            
            // 状态话语切换
            if (timeLeft === 300) {
                timerStatus.textContent = "伸个懒腰，放松五分钟 🌸";
            } else if (timeLeft === 1500) {
                timerStatus.textContent = "喝杯茶，准备开始专注 🍵";
            } else {
                timerStatus.textContent = "全力以赴，高效冲刺 💼";
            }
        });
    });

    // 开始/暂停按钮
    btnTimerStart.addEventListener('click', () => {
        if (timerRunning) {
            // 暂停
            clearInterval(timerInterval);
            timerRunning = false;
            btnTimerStart.textContent = "继续专注 ✨";
            timerStatus.textContent = "倒计时已暂停 ⏸️";
        } else {
            // 开始
            timerRunning = true;
            btnTimerStart.textContent = "暂停 ⏸️";
            timerStatus.textContent = "正在专注中，加油哦！📚";
            
            timerInterval = setInterval(() => {
                timeLeft--;
                updateTimerDisplay();
                
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    timerRunning = false;
                    btnTimerStart.textContent = "开始专注 ✨";
                    timerStatus.textContent = "太棒啦！专注圆满结束 💮";
                    
                    // 🔔 触发三大惊喜反馈：
                    playCozyChime();          // 1. 合成风铃音效
                    startFlowerConfetti(100);  // 2. 樱花漫天庆祝
                    
                    // 3. 弹窗或小气泡打气
                    const prevMotivation = motivationText.textContent;
                    motivationText.textContent = "✨ 哇！你刚刚完成了一次了不起的专注！给你发一朵大红花！🌸";
                    setTimeout(() => {
                        motivationText.textContent = prevMotivation;
                    }, 8000);
                    
                    // 重设为当前高亮的预设时间
                    const activePreset = document.querySelector('.btn-preset.active');
                    timeLeft = activePreset ? parseInt(activePreset.dataset.time, 10) : 300;
                    updateTimerDisplay();
                }
            }, 1000);
        }
    });

    // 重置按钮
    btnTimerReset.addEventListener('click', () => {
        clearInterval(timerInterval);
        timerRunning = false;
        btnTimerStart.textContent = "开始专注 ✨";
        
        const activePreset = document.querySelector('.btn-preset.active');
        timeLeft = activePreset ? parseInt(activePreset.dataset.time, 10) : 300;
        updateTimerDisplay();
        timerStatus.textContent = "喝杯茶，重新准备专注 🍵";
    });

    // 初始化时钟
    updateTimerDisplay();


    // ==========================================================================
    // 🎵 6.6.2. 倒计时到期温柔警报音效 (Synthesized Warm Alert Sound)
    // ==========================================================================
    const playCozyAlert = () => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const audioCtx = new AudioContext();
            
            // 第一声：温暖柔和的低音 (F4)
            const osc1 = audioCtx.createOscillator();
            const gain1 = audioCtx.createGain();
            osc1.type = 'triangle'; // 软三角波，声音更温柔
            osc1.frequency.setValueAtTime(349.23, audioCtx.currentTime); // F4
            gain1.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain1.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
            osc1.connect(gain1);
            gain1.connect(audioCtx.destination);
            osc1.start();
            osc1.stop(audioCtx.currentTime + 0.8);

            // 第二声：向上滑的温馨音 (A4)
            setTimeout(() => {
                const osc2 = audioCtx.createOscillator();
                const gain2 = audioCtx.createGain();
                osc2.type = 'triangle';
                osc2.frequency.setValueAtTime(440.00, audioCtx.currentTime); // A4
                gain2.gain.setValueAtTime(0.06, audioCtx.currentTime);
                gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.0);
                osc2.connect(gain2);
                gain2.connect(audioCtx.destination);
                osc2.start();
                osc2.stop(audioCtx.currentTime + 1.0);
            }, 180);
        } catch (e) {
            console.log("Audio API blocked or not supported.");
        }
    };


    // ==========================================================================
    // 💖 6.6.3. Cozy 倒计时到期鼓励弹窗逻辑 (Cozy Encouragement Modal Overlay)
    // ==========================================================================
    const encouragementModal = document.getElementById('encouragement-modal');
    const btnCloseEncouragement = document.getElementById('btn-close-encouragement');
    const btnEncouragementOk = document.getElementById('btn-encouragement-ok');
    const encouragementTitle = document.getElementById('encouragement-title');

    const showEncouragementModal = (taskTitle) => {
        if (encouragementTitle) {
            encouragementTitle.textContent = `“【${taskTitle}】时间到啦，没关系的！”`;
        }
        if (encouragementModal) {
            encouragementModal.classList.add('active');
        }
        // 飘下几片安慰的花瓣增加氛围
        startFlowerConfetti(25);
    };

    const closeEncouragement = () => {
        if (encouragementModal) {
            encouragementModal.classList.remove('active');
        }
    };
    
    if (btnCloseEncouragement) btnCloseEncouragement.addEventListener('click', closeEncouragement);
    if (btnEncouragementOk) btnEncouragementOk.addEventListener('click', closeEncouragement);
    
    // 点击弹窗卡片外部遮罩层关闭
    if (encouragementModal) {
        encouragementModal.addEventListener('click', (e) => {
            if (e.target === encouragementModal) {
                closeEncouragement();
            }
        });
    }


    // ==========================================================================
    // ⏱️ 6.6.4. 任务内置倒计时后台定时器 (Task Inner Countdown Ticking loop)
    // ==========================================================================
    setInterval(() => {
        let tasksChanged = false;
        tasks.forEach(task => {
            // 只为“未完成”且“限时”且“timeLeft > 0”的任务递减时间
            if (!task.completed && task.duration > 0 && task.timeLeft > 0) {
                task.timeLeft--;
                tasksChanged = true;
                
                if (task.timeLeft === 0) {
                    task.timerExpired = true;
                    
                    // 🔔 触发超时温馨鼓励反馈：
                    playCozyAlert();                // 1. 温柔的滑音提醒声
                    showEncouragementModal(task.title); // 2. 弹出可爱鼓励窗口
                    
                    // 3. 幼苗气泡也安慰一下
                    motivationText.textContent = `⏰ 不要灰心哦！限时任务【${task.title}】到期啦，休息一下我们继续努力，你一定能做到的！💪`;
                }
            }
        });
        
        if (tasksChanged) {
            saveTasksToStorage();
            updateListTimersOnly();
        }
    }, 1000);

    // 局部刷新 DOM 里的计时标签（秒级响应，防止卡顿抖动）
    const updateListTimersOnly = () => {
        tasks.forEach(task => {
            if (task.duration > 0) {
                const timerSpan = document.querySelector(`.todo-item[data-id="${task.id}"] .task-timer-countdown`);
                if (timerSpan) {
                    if (task.completed) {
                        timerSpan.textContent = `⏱️ 已完成`;
                        timerSpan.className = "task-timer-countdown finished";
                    } else if (task.timeLeft > 0) {
                        timerSpan.textContent = `⏱️ ${formatTime(task.timeLeft)}`;
                        timerSpan.className = "task-timer-countdown";
                    } else {
                        timerSpan.textContent = `⏰ 时间到啦！`;
                        timerSpan.className = "task-timer-countdown expired";
                        
                        // 给整条待办卡片加一个过期红底标记
                        const todoItem = document.querySelector(`.todo-item[data-id="${task.id}"]`);
                        if (todoItem && !todoItem.classList.contains('timer-expired')) {
                            todoItem.classList.add('timer-expired');
                        }
                    }
                }
            }
        });
    };


    // ==========================================================================
    // 📅 6.7. Cozy 弹窗月历逻辑 (Cozy Calendar Modal Overlay)
    // ==========================================================================
    const dateWidgetBtn = document.getElementById('date-widget-btn');
    const calendarModal = document.getElementById('calendar-modal');
    const btnCloseCalendar = document.getElementById('btn-close-calendar');
    const calendarMonthYear = document.getElementById('calendar-month-year');
    const calendarGridDays = document.getElementById('calendar-grid-days');
    const btnPrevMonth = document.getElementById('btn-prev-month');
    const btnNextMonth = document.getElementById('btn-next-month');

    let calendarDate = new Date(); // 日历当前锚定的月份

    // 打开日历
    dateWidgetBtn.addEventListener('click', () => {
        calendarDate = new Date(); // 每次打开重置为今天所在的月
        renderCalendar();
        calendarModal.classList.add('active');
        // 下几片花瓣增加气氛
        startFlowerConfetti(15);
    });

    // 关闭日历
    const closeCalendar = () => {
        calendarModal.classList.remove('active');
    };
    
    btnCloseCalendar.addEventListener('click', closeCalendar);
    
    // 点击弹窗卡片外部遮罩层关闭
    calendarModal.addEventListener('click', (e) => {
        if (e.target === calendarModal) {
            closeCalendar();
        }
    });

    // 渲染日历网格
    const renderCalendar = () => {
        calendarGridDays.innerHTML = '';
        
        const year = calendarDate.getFullYear();
        const month = calendarDate.getMonth(); // 0-11
        
        // 设置页眉文本
        calendarMonthYear.textContent = `${year}年 ${month + 1}月`;
        
        const today = new Date();
        
        // 本月第一天是星期几
        const firstDayIndex = new Date(year, month, 1).getDay();
        // 本月一共多少天
        const totalDays = new Date(year, month + 1, 0).getDate();
        // 上个月一共多少天
        const prevTotalDays = new Date(year, month, 0).getDate();
        
        // 1. 上个月的尾巴补白
        for (let i = firstDayIndex; i > 0; i--) {
            const dayDiv = document.createElement('span');
            dayDiv.className = 'calendar-day-item prev-next';
            dayDiv.textContent = prevTotalDays - i + 1;
            calendarGridDays.appendChild(dayDiv);
        }
        
        // 2. 本月的日子渲染
        for (let day = 1; day <= totalDays; day++) {
            const dayDiv = document.createElement('span');
            dayDiv.className = 'calendar-day-item';
            dayDiv.textContent = day;
            
            // 是否是“今天”
            if (
                day === today.getDate() && 
                month === today.getMonth() && 
                year === today.getFullYear()
            ) {
                dayDiv.classList.add('today');
                dayDiv.title = "今天是元气满满的一天 🌻";
            }
            
            // 绑定日期点击效果
            dayDiv.addEventListener('click', () => {
                // 清除其他已选
                const allDays = calendarGridDays.querySelectorAll('.calendar-day-item');
                allDays.forEach(d => d.classList.remove('selected'));
                
                dayDiv.classList.add('selected');
                
                // 撒一点樱花花瓣并显示气泡
                startFlowerConfetti(25);
                
                const prevMotivation = motivationText.textContent;
                motivationText.textContent = `📅 选定啦！${year}年${month+1}月${day}日 是个充满魔法和潜能的特别日子哦！`;
                setTimeout(() => {
                    motivationText.textContent = prevMotivation;
                }, 6000);
            });
            
            calendarGridDays.appendChild(dayDiv);
        }
        
        // 3. 下个月的前段补白 (凑满 6 行/42个网格，保证日历高度绝对一致整齐)
        const currentGridCount = firstDayIndex + totalDays;
        const remainingCells = 42 - currentGridCount;
        for (let i = 1; i <= remainingCells; i++) {
            const dayDiv = document.createElement('span');
            dayDiv.className = 'calendar-day-item prev-next';
            dayDiv.textContent = i;
            calendarGridDays.appendChild(dayDiv);
        }
    };

    // 月份翻页
    btnPrevMonth.addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        renderCalendar();
    });

    btnNextMonth.addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        renderCalendar();
    });


    // ==========================================================================
    // 🚀 7. 全盘系统初始化渲染
    // ==========================================================================
    renderTasks();
    renderVisions();
    renderNotes();
    
    // 初始化时也飘洒几片小花，像迎新礼物 🌸
    setTimeout(() => {
        startFlowerConfetti(20);
    }, 800);
});
