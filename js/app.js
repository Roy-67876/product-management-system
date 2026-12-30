    // ===== Data Layer (in-memory) =====
    // uid 仅作内部唯一标识，界面上显示的产品编号 = 数组下标 + 1（自动顺序编号，从 1 开始）
    // 默认 60 个示例产品，覆盖全部预设类别（电子产品/家电/工具/配件/其他），含多种货币
    const seedProducts = [
      // 电子产品 (12)
      ['电子产品', '蓝牙耳机 Pro Max', 'BT-001', 'USD', 12.50],
      ['电子产品', '智能手表 Ultra', 'SW-002', 'USD', 28.00],
      ['电子产品', 'USB-C Hub 7合1', 'UH-003', 'USD', 15.00],
      ['电子产品', '高清摄像头 1080P', 'WC-004', 'USD', 22.00],
      ['电子产品', '机械键盘 87键', 'MK-005', 'CNY', 299.00],
      ['电子产品', '无线鼠标 静音版', 'WM-006', 'CNY', 89.00],
      ['电子产品', '便携蓝牙音箱', 'PS-007', 'USD', 19.90],
      ['电子产品', '移动电源 20000mAh', 'PB-008', 'USD', 18.50],
      ['电子产品', '电子书阅读器 6寸', 'ER-009', 'EUR', 89.00],
      ['电子产品', '运动相机 4K', 'AC-010', 'USD', 65.00],
      ['电子产品', '迷你无人机', 'DV-011', 'GBP', 120.00],
      ['电子产品', '智能微型投影仪', 'PJ-012', 'USD', 98.00],
      // 家电 (12)
      ['家电', '小型空气净化器', 'AP-013', 'CNY', 499.00],
      ['家电', '扫地机器人', 'RBT-014', 'EUR', 199.00],
      ['家电', '电饭煲 4L', 'RC-015', 'CNY', 219.00],
      ['家电', '破壁机 1.5L', 'BLM-016', 'CNY', 399.00],
      ['家电', '空气炸锅 5L', 'AF-017', 'USD', 45.00],
      ['家电', '超声波加湿器', 'HM-018', 'CNY', 129.00],
      ['家电', '恒温电水壶', 'EK-019', 'USD', 25.00],
      ['家电', '无线洗地机', 'FW-020', 'CNY', 1899.00],
      ['家电', '手持挂烫机', 'SG-021', 'USD', 32.00],
      ['家电', '陶瓷电暖器', 'HE-022', 'EUR', 59.00],
      ['家电', '家用除湿机', 'DH-023', 'USD', 88.00],
      ['家电', '磨豆咖啡机', 'CM-024', 'GBP', 149.00],
      // 工具 (12)
      ['工具', '充电电钻 12V', 'CD-025', 'USD', 39.00],
      ['工具', '电动螺丝刀', 'ES-026', 'CNY', 159.00],
      ['工具', '激光测距仪 50M', 'LM-027', 'USD', 28.00],
      ['工具', '热熔胶枪 60W', 'HG-028', 'CNY', 39.00],
      ['工具', '数字万用表', 'DT-029', 'USD', 16.50],
      ['工具', '家用工具箱 46件', 'TB-030', 'CNY', 99.00],
      ['工具', '角磨机 850W', 'AG-031', 'EUR', 54.00],
      ['工具', '曲线锯 400W', 'JS-032', 'USD', 42.00],
      ['工具', '激光水平仪', 'LL-033', 'CNY', 269.00],
      ['工具', '数控焊台 60W', 'SS-034', 'USD', 58.00],
      ['工具', '台钳 4寸', 'VC-035', 'CNY', 75.00],
      ['工具', '电动打磨机', 'PG-036', 'USD', 28.00],
      // 配件 (12)
      ['配件', '无线充电器 15W', 'WC-037', 'USD', 8.90],
      ['配件', '手机壳 MagSafe', 'PC-038', 'USD', 5.50],
      ['配件', '钢化膜 两片装', 'TG-039', 'CNY', 25.00],
      ['配件', '编织数据线 1.5M', 'CB-040', 'CNY', 19.00],
      ['配件', '车载磁吸支架', 'CM-041', 'USD', 7.80],
      ['配件', '铝合金笔记本支架', 'LS-042', 'USD', 23.00],
      ['配件', '扩展坞 8合1', 'DK-043', 'EUR', 35.00],
      ['配件', '多合一读卡器', 'CR-044', 'USD', 9.90],
      ['配件', '桌面鼠标垫 大号', 'MP-045', 'CNY', 29.00],
      ['配件', '数码收纳包', 'SP-046', 'USD', 12.00],
      ['配件', '屏幕清洁套装', 'CK-047', 'USD', 8.30],
      ['配件', 'Type-C 转接头', 'AD-048', 'USD', 4.50],
      // 其他 (12)
      ['其他', '智能可视门铃', 'DB-049', 'USD', 36.00],
      ['其他', '宠物自动喂食器', 'PF-050', 'CNY', 249.00],
      ['其他', '超声波香薰机', 'AD-051', 'CNY', 69.00],
      ['其他', 'LED 护眼台灯', 'TL-052', 'USD', 21.00],
      ['其他', '反向折叠雨伞', 'UB-053', 'GBP', 14.50],
      ['其他', '智能保温杯 450ml', 'TC-054', 'CNY', 89.00],
      ['其他', '铝框行李箱 24寸', 'SC-055', 'EUR', 115.00],
      ['其他', '桌面收纳盒 三件套', 'OB-056', 'CNY', 45.00],
      ['其他', 'TPE 瑜伽垫 8mm', 'YM-057', 'USD', 18.00],
      ['其他', '钢丝负重跳绳', 'JR-058', 'CNY', 35.00],
      ['其他', '运动护腕 加压', 'WS-059', 'USD', 6.90],
      ['其他', '智能声控闹钟', 'CL-060', 'USD', 19.00],
    ];

    let products = seedProducts.map((s, i) => ({
      uid: i + 1, category: s[0], name: s[1], model: s[2], currency: s[3], price: s[4],
      stock: [50, 120, 0, 35, 80, 15, 200, 8, 45, 90, 5, 60][i % 12],
    }));

    let uidSeq = products.length + 1;
    let editingUid = null;
    let deletingUid = null;
    let trash = [];          // 回收站：被删除的商品（含删除时间），可恢复，避免误删丢数据

    // ===== Pagination =====
    let pageSize = 20;      // 每页显示的产品数（商品页与库存页共用，可在分页栏切换：10 / 20 / 50 / 100）
    let pageNum = 1;        // 当前页码（从 1 开始）
    let invPageNum = 1;      // 库存清单当前页码（从 1 开始）
    let trashPageNum = 1;    // 回收站当前页码（从 1 开始）

    // 预设类别（其他 = 手动输入自定义类别）
    const presetCats = ['电子产品', '家电', '工具', '配件', '其他'];

    // 货币符号映射
    const currencySymbols = {
      USD: '$', CNY: '¥', EUR: '€', GBP: '£',
    };

    // 获取产品的自动编号（在列表中的位置，从 1 开始）
    function getProductNo(p) {
      return products.indexOf(p) + 1;
    }

    // Category color map
    const catColors = {
      '电子产品': { bg: '#F5F3FF', text: '#635BFF' },
      '家电': { bg: '#DBEAFE', text: '#2563EB' },
      '工具': { bg: '#FEF3C7', text: '#D97706' },
      '配件': { bg: '#D1FAE5', text: '#059669' },
      '其他': { bg: '#F1F5F9', text: '#64748B' },
    };

    // 自定义类别的颜色注册表（类别名 → 颜色）
    const customCatColors = {};
    // 自定义类别可选色板
    const catColorPalette = [
      '#DC2626', '#EA580C', '#CA8A04', '#059669',
      '#0891B2', '#2563EB', '#7C3AED', '#DB2777', '#475569',
    ];
    // 数据分析页统一调色板：类别分布环形图与价格 Top10 条形图共用，保证两图配色一致
    const analyticsPalette = ['#EF4444', '#F97316', '#F59E0B', '#10B981', '#06B6D4', '#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6', '#64748B'];
    // 当前弹窗中选中的类别颜色
    let selectedCatColor = catColorPalette[5];

    // 统一取类别颜色（预设类别用固定色，自定义类别用注册的颜色，兜底灰色）
    function catColorText(cat) {
      if (catColors[cat]) return catColors[cat].text;
      return customCatColors[cat] || catColors['其他'].text;
    }

    // 渲染类别颜色色板（selected 为当前选中色）
    function renderCatSwatches(selected) {
      selectedCatColor = selected;
      document.getElementById('catColorSwatches').innerHTML = catColorPalette.map(c =>
        `<button type="button" class="cat-swatch ${c === selected ? 'selected' : ''}" style="background:${c}" title="${c}" onclick="selectCatColor('${c}')"></button>`
      ).join('');
    }

    function selectCatColor(c) { renderCatSwatches(c); }

    // ===== Render =====
    function renderTable() {
      const search = document.getElementById('searchInput').value.toLowerCase();
      const catFilter = document.getElementById('categoryFilter').value;

      let filtered = products.filter(p => {
        const no = String(getProductNo(p));
        const matchSearch = !search ||
          no.includes(search) ||
          p.name.toLowerCase().includes(search) ||
          p.model.toLowerCase().includes(search);
        const matchCat = !catFilter || p.category === catFilter;
        return matchSearch && matchCat;
      });

      const tbody = document.getElementById('tableBody');

      // 清理已不存在的选中项（例如被单独删除后）
      [...selectedUids].forEach(u => { if (!products.some(p => p.uid === u)) selectedUids.delete(u); });

      // ===== 分页计算 =====
      const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      if (pageNum > totalPages) pageNum = totalPages;
      if (pageNum < 1) pageNum = 1;
      const pageItems = filtered.slice((pageNum - 1) * pageSize, pageNum * pageSize);

      if (filtered.length === 0) {
        tbody.innerHTML = `
          <div class="empty-state">
            <svg width="48" height="48" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="2" width="7" height="7" rx="1.5" stroke-width="1.5"/>
              <rect x="11" y="2" width="7" height="7" rx="1.5" stroke-width="1.5"/>
              <rect x="2" y="11" width="7" height="7" rx="1.5" stroke-width="1.5"/>
              <rect x="11" y="11" width="7" height="7" rx="1.5" stroke-width="1.5"/>
            </svg>
            <p>暂无匹配的产品</p>
          </div>`;
        renderPagination(0, 1);
        updateBatchBar();
        return;
      }

      tbody.innerHTML = pageItems.map(p => {
        const stock = p.stock || 0;
        const threshold = 10;
        let stockCls = stock === 0 ? 'stock-out' : (stock < threshold ? 'stock-low' : 'stock-ok');
        return `
          <div class="table-row">
            <span class="col-check"><input type="checkbox" class="row-check" data-uid="${p.uid}" ${selectedUids.has(p.uid) ? 'checked' : ''} onchange="toggleRow(${p.uid}, this)"></span>
            <span class="col-id">${getProductNo(p)}</span>
            <span class="col-cat"><span class="cat-tag" style="background:${catColorText(p.category)}">${p.category}</span></span>
            <span class="col-name">${p.name}</span>
            <span class="col-model">${p.model}</span>
            <span class="col-price price-text" title="${p.currency || 'USD'}">${currencySymbols[p.currency] || ''}${p.price.toFixed(2)}</span>
            <span class="col-stock"><span class="stock-badge-sm ${stockCls}">${stock}</span></span>
            <span class="col-actions">
              <button class="btn btn-edit" onclick="event.stopPropagation();openEditModal(${p.uid})">编辑</button>
              <button class="btn btn-del" onclick="event.stopPropagation();openDeleteModal(${p.uid})">删除</button>
            </span>
          </div>`;
      }).join('');

      renderPagination(filtered.length, totalPages);
      updateBatchBar();
    }

    // 每页显示数量下拉（10 / 20 / 50 / 100），随 pageSize 实时反映选中项
    function pageSizeSelectHtml() {
      const opts = [10, 20, 50, 100].map(s =>
        `<option value="${s}" ${s === pageSize ? 'selected' : ''}>${s}</option>`
      ).join('');
      return `<span class="page-size">每页显示：<select onchange="onPageSizeChange(this)">${opts}</select></span>`;
    }

    // ===== 分页控件渲染 =====
    function renderPagination(total, totalPages) {
      const el = document.getElementById('pagination');
      if (total <= pageSize) {
        // 只有一页时仅显示统计信息 + 每页数量筛选
        el.innerHTML = (total === 0 ? '' : `<span class="page-info">共 ${total} 件产品</span>`) + pageSizeSelectHtml();
        return;
      }

      // 页码按钮（页数过多时折叠中间页码）
      let pageBtns = [];
      const addPage = (n) => pageBtns.push(
        `<button class="page-btn ${n === pageNum ? 'active' : ''}" onclick="goToPage(${n})">${n}</button>`
      );
      if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) addPage(i);
      } else {
        addPage(1);
        if (pageNum > 3) pageBtns.push('<span class="page-ellipsis">…</span>');
        for (let i = Math.max(2, pageNum - 1); i <= Math.min(totalPages - 1, pageNum + 1); i++) addPage(i);
        if (pageNum < totalPages - 2) pageBtns.push('<span class="page-ellipsis">…</span>');
        addPage(totalPages);
      }

      el.innerHTML = `
        <button class="page-btn page-nav" ${pageNum === 1 ? 'disabled' : ''} onclick="goToPage(${pageNum - 1})">‹ 上一页</button>
        ${pageBtns.join('')}
        <button class="page-btn page-nav" ${pageNum === totalPages ? 'disabled' : ''} onclick="goToPage(${pageNum + 1})">下一页 ›</button>
        <span class="page-info">共 ${total} 件 · 第 ${pageNum}/${totalPages} 页 · 每页 ${pageSize} 件</span>` + pageSizeSelectHtml();
    }

    // 切换每页显示数量：重置到第 1 页并重新渲染（商品页 / 库存页 / 回收站共用 pageSize）
    function onPageSizeChange(sel) {
      pageSize = parseInt(sel.value, 10) || 20;
      pageNum = 1;
      invPageNum = 1;       // 商品页与库存页共用 pageSize，两个列表都回到第 1 页
      trashPageNum = 1;     // 回收站同样共用 pageSize
      // 根据当前所在页面重新渲染对应列表（各列表共用同一个分页下拉）
      if (currentPage === 'inventory') renderInventory();
      else if (currentPage === 'trash') renderTrash();
      else renderTable();
    }

    function goToPage(n) {
      pageNum = n;
      renderTable();
      // 翻页后回到表格顶部
      document.querySelector('.table-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // 搜索 / 类别筛选变化时回到第 1 页
    function onFilterChange() {
      pageNum = 1;
      renderTable();
    }

    // 重置搜索框与类别筛选
    function resetSearch() {
      document.getElementById('searchInput').value = '';
      document.getElementById('categoryFilter').value = '';
      onFilterChange();
    }

    function updateCount() {
      document.getElementById('productCount').textContent = `共 ${products.length} 件商品`;
    }

    function updateCategoryFilter() {
      const sel = document.getElementById('categoryFilter');
      const current = sel.value;
      const cats = [...new Set(products.map(p => p.category))];
      const merged = [...new Set([...presetCats, ...cats])];
      sel.innerHTML = '<option value="">全部类别</option>' +
        merged.map(c => `<option value="${c}" ${c === current ? 'selected' : ''}>${c}</option>`).join('');
    }

    function refreshAll() {
      updateCount();
      updateCategoryFilter();
      renderTable();
      // 数据变化时同步刷新分析页（若当前正在展示）
      if (typeof currentPage !== 'undefined' && currentPage === 'analysis') {
        renderAnalysis();
      }
      saveProducts();   // 任意数据变更后持久化到 localStorage（含导入/增删改）
    }

    // ===== 数据持久化 (localStorage) =====
    // 带版本号，便于后续数据结构升级时迁移或忽略旧数据
    const STORAGE_KEY = 'pm_products_v1';
    const LOG_STORAGE_KEY = 'pm_op_logs_v1';   // 操作日志独立持久化，避免刷新后丢失

    function saveProducts() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          products: products,
          customCatColors: customCatColors,
          uidSeq: uidSeq,
          trash: trash,
        }));
      } catch (e) {
        // 存储失败（如配额超限）静默忽略，不影响主流程
        console.warn('本地数据保存失败：', e);
      }
    }

    function loadProducts() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;                 // 无本地数据，使用种子数据
        const data = JSON.parse(raw);
        if (!data || !Array.isArray(data.products)) return false;
        products = data.products.map(p => ({
          uid: Number(p.uid) || 0,
          category: p.category || '其他',
          name: p.name || '',
          model: p.model || '',
          currency: currencySymbols[p.currency] ? p.currency : 'USD',
          price: Number(p.price) || 0,
          stock: Number(p.stock) || 0,
        }));
        // 恢复自定义类别颜色
        if (data.customCatColors && typeof data.customCatColors === 'object') {
          Object.assign(customCatColors, data.customCatColors);
        }
        // 恢复 uid 序列，避免新增产品时与已有 uid 冲突
        uidSeq = (typeof data.uidSeq === 'number' && data.uidSeq > 0)
          ? data.uidSeq
          : (products.reduce((m, p) => Math.max(m, Number(p.uid) || 0), 0) + 1);
        // 恢复回收站数据
        if (Array.isArray(data.trash)) {
          trash = data.trash.filter(t => t && t.item).map(t => ({
            item: {
              uid: Number(t.item.uid) || 0,
              category: t.item.category || '其他',
              name: t.item.name || '',
              model: t.item.model || '',
              currency: currencySymbols[t.item.currency] ? t.item.currency : 'USD',
              price: Number(t.item.price) || 0,
              stock: Number(t.item.stock) || 0,
            },
            deletedAt: t.deletedAt || '',
          }));
        }
        return true;
      } catch (e) {
        console.warn('本地数据读取失败，使用种子数据：', e);
        return false;
      }
    }

    // 操作日志持久化（与产品数据分开存储，互不影响）
    function saveLogs() {
      try {
        localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(opLogs));
      } catch (e) {
        console.warn('操作日志保存失败：', e);
      }
    }

    function loadLogs() {
      try {
        const raw = localStorage.getItem(LOG_STORAGE_KEY);
        if (!raw) return;
        const data = JSON.parse(raw);
        if (Array.isArray(data)) {
          opLogs = data
            .filter(l => l && typeof l.text === 'string')
            .map(l => ({ type: l.type || 'update', text: l.text, time: l.time || '' }));
          logPageNum = 1;
        }
      } catch (e) {
        console.warn('操作日志读取失败：', e);
      }
    }

    // 恢复为系统默认数据（清空本地存储）
    function resetProducts() {
      showModal('resetDataModal');
    }
    function closeResetModal() {
      hideModal('resetDataModal');
    }
    function confirmResetProducts() {
      closeResetModal();
      localStorage.removeItem(STORAGE_KEY);
      products = seedProducts.map((s, i) => ({
        uid: i + 1, category: s[0], name: s[1], model: s[2], currency: s[3], price: s[4],
        stock: [50, 120, 0, 35, 80, 15, 200, 8, 45, 90, 5, 60][i % 12],
      }));
      uidSeq = products.length + 1;
      Object.keys(customCatColors).forEach(k => delete customCatColors[k]);
      pageNum = 1; invPageNum = 1;
      refreshAll();
      showToast('已恢复为默认数据', 'success');
      addLog('reset', '恢复系统默认数据');
    }

    // ===== Page Switch =====
    let currentPage = 'products';
    const PAGE_STORAGE_KEY = 'pm_current_page_v1';
    const VALID_PAGES = ['products', 'inventory', 'analysis', 'log', 'about', 'trash', 'data'];

    // 读取上次停留的页面（刷新后恢复，避免总是回到商品管理页）
    function getSavedPage() {
      try {
        const p = localStorage.getItem(PAGE_STORAGE_KEY);
        if (p && VALID_PAGES.includes(p)) return p;
      } catch (e) {}
      return 'products';
    }

    function showPage(page) {
      currentPage = page;
      try { localStorage.setItem(PAGE_STORAGE_KEY, page); } catch (e) {}
      // 只切换菜单高亮与内容区，顶栏（标题/角标/按钮）保持不变
      document.getElementById('navProducts').classList.toggle('active', page === 'products');
      document.getElementById('navAnalysis').classList.toggle('active', page === 'analysis');
      document.getElementById('navAbout').classList.toggle('active', page === 'about');
      document.getElementById('navLog').classList.toggle('active', page === 'log');
      document.getElementById('navInventory').classList.toggle('active', page === 'inventory');
      document.getElementById('navTrash').classList.toggle('active', page === 'trash');
      document.getElementById('navData').classList.toggle('active', page === 'data');
      document.getElementById('productPage').style.display = page === 'products' ? 'flex' : 'none';
      document.getElementById('analysisPage').style.display = page === 'analysis' ? 'flex' : 'none';
      document.getElementById('aboutPage').style.display = page === 'about' ? 'flex' : 'none';
      document.getElementById('logPage').style.display = page === 'log' ? 'flex' : 'none';
      document.getElementById('inventoryPage').style.display = page === 'inventory' ? 'flex' : 'none';
      document.getElementById('trashPage').style.display = page === 'trash' ? 'flex' : 'none';
      document.getElementById('dataPage').style.display = page === 'data' ? 'flex' : 'none';
      if (page === 'analysis') renderAnalysis();
      if (page === 'log') renderLogs();
      if (page === 'inventory') renderInventory();
      if (page === 'trash') renderTrash();
    }

    // ===== Data Analysis =====（纯 SVG/CSS 绘制，无外部依赖）

    // 数字滚动动画：从 0 平滑增长到目标值
    function animateNumber(el, target, decimals, prefix, delay = 0) {
      const duration = 700;
      const start = performance.now() + delay * 1000;
      function tick(now) {
        if (now < start) { requestAnimationFrame(tick); return; }
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
        el.textContent = prefix + (target * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    function renderAnalysis() {
      const total = products.length;
      const empty = document.getElementById('analysisEmpty');
      const content = document.getElementById('analysisContent');
      empty.style.display = total === 0 ? 'flex' : 'none';
      content.style.display = total === 0 ? 'none' : 'flex';
      if (total === 0) return;

      // ---- KPI ----
      const catCounts = {};
      products.forEach(p => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });
      const cats = Object.keys(catCounts);
      const currencies = [...new Set(products.map(p => p.currency || 'USD'))];

      // 主要货币 = 使用该货币的产品数最多
      const curCounts = {};
      products.forEach(p => {
        const c = p.currency || 'USD';
        curCounts[c] = (curCounts[c] || 0) + 1;
      });
      const majorCur = Object.keys(curCounts).sort((a, b) => curCounts[b] - curCounts[a])[0];
      const majorPrices = products.filter(p => (p.currency || 'USD') === majorCur).map(p => p.price);
      const majorAvg = majorPrices.reduce((s, v) => s + v, 0) / majorPrices.length;

      document.getElementById('kpiTotal').textContent = '0';
      document.getElementById('kpiCategories').textContent = '0';
      document.getElementById('kpiCurrencies').textContent = '0';
      document.getElementById('kpiMajorCur').textContent = majorCur;
      document.getElementById('kpiAvgPrice').textContent = '-';
      animateNumber(document.getElementById('kpiTotal'), total, 0, '', 0.05);
      animateNumber(document.getElementById('kpiCategories'), cats.length, 0, '', 0.15);
      animateNumber(document.getElementById('kpiCurrencies'), currencies.length, 0, '', 0.25);
      animateNumber(document.getElementById('kpiAvgPrice'), majorAvg, 2, (currencySymbols[majorCur] || ''), 0.35);

      // ---- 图表1：各类别产品数量（SVG 环形图 + 图例）----
      const R = 70, CX = 90, CY = 90, C = 2 * Math.PI * R;
      let offset = 0;
      const segments = cats.map((c, i) => {
        const color = analyticsPalette[i % analyticsPalette.length];
        const len = (catCounts[c] / total) * C;
        // 初始 dasharray 为 0（不可见），插入后由 JS 触发过渡动画生长到目标长度
        const seg = `<circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${color}" stroke-width="34" stroke-dasharray="0 ${C.toFixed(2)}" data-len="${len.toFixed(2)}" data-c="${C.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${CX} ${CY})" style="transition-delay:${i * 0.08}s"><title>${c}：${catCounts[c]} 件</title></circle>`;
        offset += len;
        return seg;
      }).join('');

      const legend = cats.map((c, i) => {
        const color = analyticsPalette[i % analyticsPalette.length];
        return `
          <div class="legend-item" style="animation-delay:${0.2 + i * 0.08}s">
            <span class="legend-dot" style="background:${color}"></span>
            <span class="legend-name">${c}</span>
            <span class="legend-count">${catCounts[c]}</span>
          </div>`;
      }).join('');

      document.getElementById('chartCategory').innerHTML = `
        <div class="doughnut-wrap">
          <div class="doughnut-chart">
            <svg viewBox="0 0 180 180" width="180" height="180">${segments}</svg>
            <div class="doughnut-center">
              <div class="dc-num" id="dcNum">0</div>
              <div class="dc-label">总数</div>
            </div>
          </div>
          <div class="doughnut-legend">${legend}</div>
        </div>`;

      // 双 rAF 确保初始样式已渲染，再设置目标值触发过渡动画
      requestAnimationFrame(() => requestAnimationFrame(() => {
        document.querySelectorAll('#chartCategory circle[data-len]').forEach(el => {
          const len = parseFloat(el.getAttribute('data-len'));
          const circ = parseFloat(el.getAttribute('data-c'));
          el.setAttribute('stroke-dasharray', `${len.toFixed(2)} ${(circ - len).toFixed(2)}`);
        });
      }));

      // 中心总数数字滚动
      animateNumber(document.getElementById('dcNum'), total, 0, '');

      // ---- 图表2：各货币产品价格 Top 10（按货币分别统计，币种内排序取 Top10）----
      // 货币配色（与各货币价格统计表共用，提前定义避免重复声明）
      const currencyColors = {
        USD: '#F97316', CNY: '#DC2626', EUR: '#1D4ED8', GBP: '#047857',
      };
      const priceTopHtml = currencies.map((cur) => {
        const list = products
          .filter(p => (p.currency || 'USD') === cur)
          .sort((a, b) => b.price - a.price)
          .slice(0, 10);
        const sym = currencySymbols[cur] || '';
        const maxP = Math.max(...list.map(p => p.price), 0);
        const curColor = currencyColors[cur] || '#475569';
        const subBars = list.map((p, i) => {
          const barColor = analyticsPalette[i % analyticsPalette.length];
          const pct = maxP > 0 ? (p.price / maxP) * 100 : 0;
          return `
            <div class="bar-row" style="animation-delay:${i * 0.06}s">
              <span class="bar-label" title="${p.name}（${cur}）">${p.name}</span>
              <span class="bar-track"><span class="bar-fill" style="width:${pct.toFixed(1)}%;background:${barColor};animation-delay:${i * 0.06}s"></span></span>
              <span class="bar-value">${sym}${p.price.toFixed(2)}</span>
            </div>`;
        }).join('');
        return `
          <div class="chart-card">
            <h3><span style="color:${curColor}">${cur}</span> 价格 Top 10</h3>
            <div class="bars-wrap">${subBars || '<div class="empty-state">暂无数据</div>'}</div>
          </div>`;
      }).join('');
      document.getElementById('chartPriceGrid').innerHTML = priceTopHtml;

      // ---- 各货币价格统计表 ----
      const rows = currencies.map((cur, idx) => {
        const list = products.filter(p => (p.currency || 'USD') === cur).map(p => p.price);
        const min = Math.min(...list);
        const max = Math.max(...list);
        const avg = list.reduce((s, v) => s + v, 0) / list.length;
        const sym = currencySymbols[cur] || '';
        const color = currencyColors[cur] || '#475569';
        return `
          <div class="stats-body-row" style="animation-delay:${0.3 + idx * 0.06}s">
            <span class="st-currency"><span class="st-badge" style="background:${color}">${cur}</span></span>
            <span class="st-num" style="color:${color}">${list.length}</span>
            <span class="st-max" style="color:${color}">${sym}${max.toFixed(2)}</span>
            <span class="st-min" style="color:${color}">${sym}${min.toFixed(2)}</span>
            <span class="st-avg" style="color:${color}">${sym}${avg.toFixed(2)}</span>
          </div>`;
      }).join('');
      document.getElementById('currencyStatsBody').innerHTML = rows;

      // ---- 各类别平均价格（横向条形图，按产品类别分组；配色与类别分布一致）----
      const catAvg = cats.map((c, i) => {
        const list = products.filter(p => p.category === c).map(p => p.price);
        const avg = list.reduce((s, v) => s + v, 0) / list.length;
        return { cat: c, avg, count: list.length };
      });
      // 确保「其他」类别始终排在最后（稳定排序：仅把"其他"后置，其余保持原顺序）
      catAvg.sort((a, b) => (a.cat === '其他' ? 1 : 0) - (b.cat === '其他' ? 1 : 0));
      const maxCatAvg = Math.max(...catAvg.map(x => x.avg), 0);
      const catAvgBars = catAvg.map((x, i) => {
        const color = analyticsPalette[i % analyticsPalette.length];
        const pct = maxCatAvg > 0 ? (x.avg / maxCatAvg) * 100 : 0;
        return `
          <div class="bar-row" style="animation-delay:${i * 0.06}s">
            <span class="bar-label" title="${x.cat}（${x.count} 件）">${x.cat}</span>
            <span class="bar-track"><span class="bar-fill" style="width:${pct.toFixed(1)}%;background:${color};animation-delay:${i * 0.06}s"></span></span>
            <span class="bar-value">${x.avg.toFixed(2)}</span>
          </div>`;
      }).join('');
      document.getElementById('chartCategoryAvg').innerHTML = catAvgBars || '<div class="empty-state">暂无数据</div>';
    }

    // 类别选择"其他"时显示自定义输入框 + 颜色色板
    function toggleCustomCat() {
      const isOther = document.getElementById('fldCategory').value === '其他';
      document.getElementById('customCatGroup').style.display = isOther ? '' : 'none';
      if (isOther) {
        // 若输入框中已有自定义类别名，回填其已保存颜色；否则用默认色
        const cur = document.getElementById('fldCustomCategory').value.trim();
        renderCatSwatches(customCatColors[cur] || catColorPalette[5]);
      } else {
        document.getElementById('fldCustomCategory').value = '';
      }
    }

    // ===== Modal: Add =====
    function openAddModal() {
      editingUid = null;
      document.getElementById('modalTitle').textContent = '添加产品';
      document.getElementById('fldId').value = `${products.length + 1}（自动生成，不可修改）`;
      document.getElementById('fldId').disabled = true;
      document.getElementById('fldCategory').value = '电子产品';
      document.getElementById('fldCustomCategory').value = '';
      document.getElementById('customCatGroup').style.display = 'none';
      document.getElementById('fldName').value = '';
      document.getElementById('fldModel').value = '';
      document.getElementById('fldCurrency').value = 'USD';
  document.getElementById('fldPrice').value = '';
  document.getElementById('fldStock').value = '0';
  showModal('productModal');
      document.getElementById('fldName').focus();
    }

    // ===== Modal: Edit =====
    function openEditModal(uid) {
      const p = products.find(x => x.uid === uid);
      if (!p) return;
      editingUid = uid;
      document.getElementById('modalTitle').textContent = '编辑产品';
      document.getElementById('fldId').value = `${getProductNo(p)}（自动编号，不可修改）`;
      document.getElementById('fldId').disabled = true;
      // 预设类别直接选中；自定义类别选中"其他"并回填名称
      if (presetCats.includes(p.category)) {
        document.getElementById('fldCategory').value = p.category;
        document.getElementById('fldCustomCategory').value = '';
        document.getElementById('customCatGroup').style.display = 'none';
      } else {
        document.getElementById('fldCategory').value = '其他';
        document.getElementById('fldCustomCategory').value = p.category;
        document.getElementById('customCatGroup').style.display = '';
        // 回填该自定义类别已选的颜色
        renderCatSwatches(customCatColors[p.category] || catColorPalette[5]);
      }
      document.getElementById('fldName').value = p.name;
      document.getElementById('fldModel').value = p.model;
      document.getElementById('fldCurrency').value = currencySymbols[p.currency] ? p.currency : 'USD';
  document.getElementById('fldPrice').value = p.price;
  document.getElementById('fldStock').value = p.stock || 0;
  showModal('productModal');
    }

    function closeModal() {
      hideModal('productModal');
      editingUid = null;
    }

    // ===== Save (Add or Edit) =====
    // 型号唯一性检查：排除指定 uid（编辑自身），匹配时忽略大小写
    function isDuplicateModel(model, exceptUid) {
      const m = (model || '').trim().toLowerCase();
      if (!m) return false;
      return products.some(p => p.uid !== exceptUid && (p.model || '').trim().toLowerCase() === m);
    }

    function saveProduct() {
      const name = document.getElementById('fldName').value.trim();
      const model = document.getElementById('fldModel').value.trim();
      const priceStr = document.getElementById('fldPrice').value;
      const currency = document.getElementById('fldCurrency').value;
      const stock = parseInt(document.getElementById('fldStock').value) || 0;

      // 类别：选择"其他"时取手动输入的名称（为空则保留"其他"）；自定义类别注册所选颜色
      let category = document.getElementById('fldCategory').value;
      if (category === '其他') {
        const custom = document.getElementById('fldCustomCategory').value.trim();
        if (custom) {
          category = custom;
          // 保存/更新该自定义类别的颜色
          customCatColors[custom] = selectedCatColor;
        }
      }

      if (!name) { showToast('请输入产品名称', 'error'); return; }
      if (!model) { showToast('请输入产品型号', 'error'); return; }
      if (isDuplicateModel(model, editingUid)) { showToast('型号已存在，请使用唯一型号', 'error'); return; }
      if (priceStr === '' || isNaN(parseFloat(priceStr)) || parseFloat(priceStr) < 0) {
        showToast('请输入有效的价格', 'error'); return;
      }

      const price = parseFloat(priceStr);
      // 先记住本次是"编辑"还是"新增"（closeModal 会清空 editingUid）
      const wasEditing = !!editingUid;

      if (editingUid) {
        const p = products.find(x => x.uid === editingUid);
        if (p) {
          p.name = name;
          p.model = model;
          p.price = price;
          p.currency = currency;
          p.category = category;
          p.stock = stock;
          showToast(`产品「${name}」已更新`, 'success');
          addLog('edit', `编辑产品「${name}」（编号 ${getProductNo(p)}）`);
        }
      } else {
        // 新产品追加到末尾，自动编号为当前数量 + 1
        products.push({ uid: uidSeq++, category, name, model, currency, price, stock });
        showToast(`产品「${name}」已添加，编号为 ${products.length}`, 'success');
        addLog('add', `添加产品「${name}」（编号 ${products.length}）`);
      }

      closeModal();
      refreshAll();

      // 仅新增产品后跳到最后一页，便于看到新编号；编辑后停留在当前页
      if (!wasEditing) {
        const search = document.getElementById('searchInput').value.toLowerCase();
        const catFilter = document.getElementById('categoryFilter').value;
        const cnt = products.filter(p => {
          const no = String(getProductNo(p));
          const okS = !search || no.includes(search) || p.name.toLowerCase().includes(search) || p.model.toLowerCase().includes(search);
          return okS && (!catFilter || p.category === catFilter);
        }).length;
        pageNum = Math.max(1, Math.ceil(cnt / pageSize));
        renderTable();
      }
    }

    // ===== Modal: Batch Add =====
    function batchRowHtml() {
      const opts = presetCats.map(c => `<option value="${c}">${c}</option>`).join('');
      const curOpts = ['USD', 'CNY', 'EUR', 'GBP'].map(c => `<option value="${c}"${c === 'USD' ? ' selected' : ''}>${c}</option>`).join('');
      return `
        <div class="batch-add-row">
          <select class="ba-cat">${opts}</select>
          <input class="ba-name" type="text" placeholder="名称">
          <input class="ba-model" type="text" placeholder="型号">
          <select class="ba-currency">${curOpts}</select>
          <input class="ba-price" type="number" placeholder="价格" step="0.01" min="0">
          <input class="ba-stock" type="number" placeholder="库存" step="1" min="0" value="0">
          <button class="btn btn-red ba-remove" type="button" title="删除该行" onclick="removeBatchRow(this)">删除</button>
        </div>`;
    }

    function openBatchAddModal() {
      const box = document.getElementById('batchAddRows');
      box.innerHTML = batchRowHtml() + batchRowHtml() + batchRowHtml();
      showModal('batchAddModal');
      const first = box.querySelector('.ba-name');
      if (first) first.focus();
    }

    function appendBatchRow() {
      document.getElementById('batchAddRows').insertAdjacentHTML('beforeend', batchRowHtml());
    }

    function removeBatchRow(btn) {
      const rows = document.querySelectorAll('#batchAddRows .batch-add-row');
      if (rows.length <= 1) { showToast('至少保留一行', 'error'); return; }
      btn.closest('.batch-add-row').remove();
    }

    function closeBatchAddModal() {
      hideModal('batchAddModal');
    }

    function confirmBatchAdd() {
      const rows = Array.from(document.querySelectorAll('#batchAddRows .batch-add-row'));
      const added = [];
      const seenModels = new Set();
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        const category = row.querySelector('.ba-cat').value;
        const name = row.querySelector('.ba-name').value.trim();
        const model = row.querySelector('.ba-model').value.trim();
        const currency = row.querySelector('.ba-currency').value;
        const priceStr = row.querySelector('.ba-price').value;
        const stock = parseInt(row.querySelector('.ba-stock').value) || 0;
        // 跳过完全空行（名称/型号/价格均为空）
        if (!name && !model && priceStr === '') continue;
        const lineNo = r + 1;
        if (!name) { showToast(`第 ${lineNo} 行请输入名称`, 'error'); return; }
        if (!model) { showToast(`第 ${lineNo} 行请输入型号`, 'error'); return; }
        const modelKey = model.toLowerCase();
        if (products.some(p => (p.model || '').trim().toLowerCase() === modelKey) || seenModels.has(modelKey)) {
          showToast(`第 ${lineNo} 行型号「${model}」重复`, 'error'); return;
        }
        seenModels.add(modelKey);
        const price = parseFloat(priceStr);
        if (priceStr === '' || isNaN(price) || price < 0) {
          showToast(`第 ${lineNo} 行请输入有效的价格`, 'error'); return;
        }
        added.push({
          uid: uidSeq++,
          category,
          name,
          model,
          currency,
          price,
          stock: stock < 0 ? 0 : stock,
        });
      }
      if (added.length === 0) { showToast('请至少填写一行完整的产品信息', 'error'); return; }
      products.push(...added);
      addLog('add', `批量添加 ${added.length} 个产品`);
      closeBatchAddModal();
      refreshAll();
      // 跳到最后一页查看新添加的产品
      const search = document.getElementById('searchInput').value.toLowerCase();
      const catFilter = document.getElementById('categoryFilter').value;
      const cnt = products.filter(p => {
        const no = String(getProductNo(p));
        const okS = !search || no.includes(search) || p.name.toLowerCase().includes(search) || p.model.toLowerCase().includes(search);
        return okS && (!catFilter || p.category === catFilter);
      }).length;
      pageNum = Math.max(1, Math.ceil(cnt / pageSize));
      renderTable();
      showToast(`已批量添加 ${added.length} 个产品`, 'success');
    }

    // ===== Delete =====
    function openDeleteModal(uid) {
      const p = products.find(x => x.uid === uid);
      if (!p) return;
      deletingUid = uid;
      document.getElementById('deleteName').textContent = p.name;
      showModal('deleteModal');
    }

    function closeDeleteModal() {
      hideModal('deleteModal');
      deletingUid = null;
    }

    function confirmDelete() {
      const p = products.find(x => x.uid === deletingUid);
      if (p) {
        products = products.filter(x => x.uid !== deletingUid);
        selectedUids.delete(deletingUid);
        moveToTrash(p);
        showToast(`产品「${p.name}」已移入回收站，可在「回收站」中恢复`, 'success');
        addLog('delete', `删除产品「${p.name}」（原编号 ${getProductNo(p)}），移入回收站`);
      }
      closeDeleteModal();
      refreshAll();
    }

    // ===== 批量操作 =====
    // 已选中的产品 uid 集合（跨页保留）
    let selectedUids = new Set();

    // 取当前页（考虑搜索/类别筛选与分页）可见的产品 uid 列表
    function getCurrentPageUids() {
      const search = document.getElementById('searchInput').value.toLowerCase();
      const catFilter = document.getElementById('categoryFilter').value;
      const filtered = products.filter(p => {
        const no = String(getProductNo(p));
        const matchSearch = !search ||
          no.includes(search) ||
          p.name.toLowerCase().includes(search) ||
          p.model.toLowerCase().includes(search);
        const matchCat = !catFilter || p.category === catFilter;
        return matchSearch && matchCat;
      });
      const start = (pageNum - 1) * pageSize;
      return filtered.slice(start, start + pageSize).map(p => p.uid);
    }

    // 刷新批量操作栏：显示/隐藏、计数、表头全选框状态
    function updateBatchBar() {
      const bar = document.getElementById('batchBar');
      const count = selectedUids.size;
      document.getElementById('batchCount').textContent = count;
      bar.style.display = count > 0 ? 'flex' : 'none';
      const checkAll = document.getElementById('checkAll');
      if (!checkAll) return;
      const pageUids = getCurrentPageUids();
      if (pageUids.length === 0) {
        checkAll.checked = false;
        checkAll.indeterminate = false;
      } else {
        const allSelected = pageUids.every(u => selectedUids.has(u));
        const someSelected = pageUids.some(u => selectedUids.has(u));
        checkAll.checked = allSelected;
        checkAll.indeterminate = !allSelected && someSelected;
      }
    }

    // 表头全选：选中/取消当前页全部
    function toggleSelectAll(el) {
      const pageUids = getCurrentPageUids();
      if (el.checked) {
        pageUids.forEach(u => selectedUids.add(u));
      } else {
        pageUids.forEach(u => selectedUids.delete(u));
      }
      renderTable();
      updateBatchBar();
    }

    // 单行勾选
    function toggleRow(uid, el) {
      if (el.checked) selectedUids.add(uid);
      else selectedUids.delete(uid);
      updateBatchBar();
    }

    // 取消全部选择
    function clearSelection() {
      selectedUids.clear();
      renderTable();
      updateBatchBar();
    }

    // 批量删除
    function openBatchDeleteModal() {
      if (selectedUids.size === 0) return;
      document.getElementById('batchDeleteCount').textContent = selectedUids.size;
      showModal('batchDeleteModal');
    }
    function closeBatchDeleteModal() {
      hideModal('batchDeleteModal');
    }
    function confirmBatchDelete() {
      const n = selectedUids.size;
      const removed = products.filter(p => selectedUids.has(p.uid));
      products = products.filter(p => !selectedUids.has(p.uid));
      removed.forEach(p => moveToTrash(p));
      selectedUids.clear();
      showToast(`已批量删除 ${n} 个产品，已移入回收站`, 'success');
      addLog('delete', `批量删除 ${n} 个产品，移入回收站`);
      closeBatchDeleteModal();
      refreshAll();   // 经 refreshAll 自动持久化到 localStorage
    }

    // ===== 回收站 =====
    // 将单个产品移入回收站（从 products 移除并记入 trash，保留删除时间）
    function moveToTrash(p) {
      const d = new Date();
      const pad = n => String(n).padStart(2, '0');
      const deletedAt = `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
      trash.unshift({ item: { ...p }, deletedAt });
    }
    // 从回收站恢复（移回 products，uid 唯一不会冲突）
    function restoreFromTrash(idx) {
      const t = trash[idx];
      if (!t) return;
      products.push({ ...t.item });
      trash.splice(idx, 1);
      showToast(`已恢复产品「${t.item.name}」`, 'success');
      addLog('add', `从回收站恢复产品「${t.item.name}」`);
      refreshAll();
      renderTrash();
    }
    // 从回收站彻底删除（不可恢复）
    let purgeIdx = null;
    function purgeFromTrash(idx) {
      const t = trash[idx];
      if (!t) return;
      purgeIdx = idx;
      document.getElementById('purgeTrashName').textContent = t.item.name;
      showModal('purgeTrashModal');
    }
    function closePurgeTrashModal() {
      hideModal('purgeTrashModal');
      purgeIdx = null;
    }
    function confirmPurgeTrash() {
      const t = trash[purgeIdx];
      if (t) {
        trash.splice(purgeIdx, 1);
        addLog('delete', `彻底删除回收站中的产品「${t.item.name}」`);
        saveProducts();
        renderTrash();
      }
      closePurgeTrashModal();
    }
    // 清空回收站
    function emptyTrash() {
      if (trash.length === 0) return;
      document.getElementById('emptyTrashCount').textContent = trash.length;
      showModal('emptyTrashModal');
    }
    function closeEmptyTrashModal() {
      hideModal('emptyTrashModal');
    }
    function confirmEmptyTrash() {
      const n = trash.length;
      trash = [];
      addLog('delete', `清空回收站（${n} 个产品）`);
      saveProducts();
      renderTrash();
      closeEmptyTrashModal();
    }
    // 渲染回收站列表
    function renderTrash() {
      const wrap = document.getElementById('trashList');
      if (!wrap) return;
      const emptyBtn = document.getElementById('trashEmptyBtn');
      if (trash.length === 0) {
        wrap.innerHTML = '<div class="trash-empty">回收站为空。已删除的商品会显示在这里，可随时恢复，避免误删丢失数据。</div>';
        if (emptyBtn) emptyBtn.style.display = 'none';
        const pel = document.getElementById('trashPagination');
        if (pel) pel.innerHTML = '';
        return;
      }
      if (emptyBtn) emptyBtn.style.display = 'inline-block';
      // 分页计算（与商品页/库存页共用同一套 pageSize 与每页显示下拉）
      const totalPages = Math.max(1, Math.ceil(trash.length / pageSize));
      if (trashPageNum > totalPages) trashPageNum = totalPages;
      if (trashPageNum < 1) trashPageNum = 1;
      const start = (trashPageNum - 1) * pageSize;
      const pageItems = trash.slice(start, start + pageSize);
      wrap.innerHTML = `
        <table class="trash-table">
          <thead>
            <tr>
              <th>编号</th><th>名称</th><th>类别</th><th>型号</th><th>删除时间</th><th class="trash-actions-col">操作</th>
            </tr>
          </thead>
          <tbody>
            ${pageItems.map((t, k) => {
              const i = start + k;   // 真实下标，确保恢复/彻底删除定位准确
              return `
              <tr>
                <td>${t.item.uid}</td>
                <td class="trash-name">${escapeHtml(t.item.name)}</td>
                <td>${escapeHtml(t.item.category)}</td>
                <td>${escapeHtml(t.item.model)}</td>
                <td>${t.deletedAt || '—'}</td>
                <td class="trash-actions-col">
                  <button class="btn btn-edit" onclick="restoreFromTrash(${i})">恢复</button>
                  <button class="btn btn-del" onclick="purgeFromTrash(${i})">彻底删除</button>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>`;
      renderTrashPagination(trash.length, totalPages);
    }
    // ===== 回收站分页（与商品页/库存页共用同一套分页功能：pageSize + 每页显示下拉） =====
    function renderTrashPagination(total, totalPages) {
      const el = document.getElementById('trashPagination');
      if (!el) return;
      if (total <= pageSize) {
        el.innerHTML = (total === 0 ? '' : `<span class="page-info">共 ${total} 件</span>`) + pageSizeSelectHtml();
        return;
      }
      let pageBtns = [];
      const addPage = (n) => pageBtns.push(
        `<button class="page-btn ${n === trashPageNum ? 'active' : ''}" onclick="goToTrashPage(${n})">${n}</button>`
      );
      if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) addPage(i);
      } else {
        addPage(1);
        if (trashPageNum > 3) pageBtns.push('<span class="page-ellipsis">…</span>');
        for (let i = Math.max(2, trashPageNum - 1); i <= Math.min(totalPages - 1, trashPageNum + 1); i++) addPage(i);
        if (trashPageNum < totalPages - 2) pageBtns.push('<span class="page-ellipsis">…</span>');
        addPage(totalPages);
      }
      el.innerHTML = `
        <button class="page-btn page-nav" ${trashPageNum === 1 ? 'disabled' : ''} onclick="goToTrashPage(${trashPageNum - 1})">‹ 上一页</button>
        ${pageBtns.join('')}
        <button class="page-btn page-nav" ${trashPageNum === totalPages ? 'disabled' : ''} onclick="goToTrashPage(${trashPageNum + 1})">下一页 ›</button>
        <span class="page-info">共 ${total} 件 · 第 ${trashPageNum}/${totalPages} 页 · 每页 ${pageSize} 件</span>` + pageSizeSelectHtml();
    }
    function goToTrashPage(n) {
      trashPageNum = n;
      renderTrash();
      const c = document.querySelector('.trash-card');
      if (c) c.scrollTop = 0;
    }
    // 简单 HTML 转义，防止名称/型号中的特殊字符破坏表格结构
    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
    }

    // 批量修改类别
    function batchChangeCategory() {
      if (selectedUids.size === 0) return;
      const sel = document.getElementById('batchCatSelect');
      const cats = [...new Set([...presetCats, ...products.map(p => p.category)])];
      sel.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
      document.getElementById('batchCatCount').textContent = selectedUids.size;
      showModal('batchCatModal');
    }
    function closeBatchCatModal() {
      hideModal('batchCatModal');
    }
    function confirmBatchCategory() {
      const newCat = document.getElementById('batchCatSelect').value;
      let n = 0;
      products.forEach(p => { if (selectedUids.has(p.uid)) { p.category = newCat; n++; } });
      selectedUids.clear();
      showToast(`已将 ${n} 个产品的类别改为「${newCat}」`, 'success');
      addLog('update', `批量修改 ${n} 个产品类别为「${newCat}」`);
      closeBatchCatModal();
      refreshAll();
    }

    // 批量修改价格
    function openBatchPriceModal() {
      if (selectedUids.size === 0) return;
      document.getElementById('batchPriceCount').textContent = selectedUids.size;
      document.getElementById('batchPriceMode').value = 'set';
      document.getElementById('batchPriceDeltaType').value = 'amount';
      document.getElementById('batchPriceValue').value = '';
      syncPriceInputs();
      showModal('batchPriceModal');
    }
    function syncPriceInputs() {
      const mode = document.getElementById('batchPriceMode').value;
      document.getElementById('batchPriceDeltaTypeRow').style.display = (mode === 'set') ? 'none' : '';
      document.getElementById('batchPriceValueLabel').textContent = (mode === 'set') ? '新价格' : '调整数值';
    }
    function closeBatchPriceModal() {
      hideModal('batchPriceModal');
    }
    function confirmBatchPrice() {
      const mode = document.getElementById('batchPriceMode').value;
      const deltaType = document.getElementById('batchPriceDeltaType').value;
      const raw = parseFloat(document.getElementById('batchPriceValue').value);
      if (isNaN(raw) || raw < 0) { showToast('请输入有效的数值', 'error'); return; }
      let n = 0;
      products.forEach(p => {
        if (!selectedUids.has(p.uid)) return;
        const old = Number(p.price) || 0;
        let val = old;
        if (mode === 'set') val = raw;
        else if (mode === 'increase') val = (deltaType === 'percent') ? old * (1 + raw / 100) : old + raw;
        else if (mode === 'decrease') val = (deltaType === 'percent') ? old * (1 - raw / 100) : old - raw;
        val = Math.max(0, val);
        p.price = Math.round(val * 100) / 100;
        n++;
      });
      selectedUids.clear();
      showToast(`已更新 ${n} 个产品的价格`, 'success');
      addLog('update', `批量调整 ${n} 个产品价格`);
      closeBatchPriceModal();
      refreshAll();   // 经 refreshAll 自动持久化到 localStorage
    }

    // 批量修改库存
    function openBatchStockModal() {
      if (selectedUids.size === 0) return;
      document.getElementById('batchStockCount').textContent = selectedUids.size;
      document.getElementById('batchStockMode').value = 'set';
      document.getElementById('batchStockValue').value = '';
      showModal('batchStockModal');
    }
    function closeBatchStockModal() {
      hideModal('batchStockModal');
    }
    function confirmBatchStock() {
      const mode = document.getElementById('batchStockMode').value;
      const raw = parseInt(document.getElementById('batchStockValue').value, 10);
      if (isNaN(raw) || raw < 0) { showToast('请输入有效的非负整数', 'error'); return; }
      let n = 0;
      products.forEach(p => {
        if (!selectedUids.has(p.uid)) return;
        const old = Number(p.stock) || 0;
        let val = old;
        if (mode === 'set') val = raw;
        else if (mode === 'in') val = old + raw;
        else if (mode === 'out') val = old - raw;
        val = Math.max(0, Math.floor(val));
        p.stock = val;
        n++;
      });
      selectedUids.clear();
      showToast(`已更新 ${n} 个产品的库存`, 'success');
      addLog('update', `批量调整 ${n} 个产品库存`);
      closeBatchStockModal();
      refreshAll();
    }

    // ===== JSON Export =====
    function exportJSON() {
      if (products.length === 0) {
        showToast('没有产品可导出', 'error');
        return;
      }
      // 导出时产品编号按当前顺序 1..n 生成，并附带类别颜色（含预设/自定义类别的实际显示色）
      const exportData = products.map((p, idx) => ({
        id: idx + 1,
        category: p.category,
        categoryColor: catColorText(p.category),
        name: p.name,
        model: p.model,
        currency: p.currency || 'USD',
        price: p.price,
        stock: p.stock || 0,
      }));
      // 导出时一并包含操作日志，便于完整备份与审计追溯
      const data = JSON.stringify({ products: exportData, operationLogs: opLogs }, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      // 文件名格式：products_data_年月日时分秒（如 products_data_20260815185230.json）
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      const ts = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
      a.download = `products_data_${ts}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`已导出 ${products.length} 条产品数据`, 'success');
      addLog('export', `导出 ${products.length} 条产品数据为 JSON 文件`);
    }

    // ===== JSON Import =====
    function importJSON(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const data = JSON.parse(e.target.result);
          // 兼容旧版（纯数组）与新版（{products:[...], operationLogs:[...]}）导出格式
          let importProducts, importLogs = null;
          if (Array.isArray(data)) {
            importProducts = data;
          } else if (data && Array.isArray(data.products)) {
            importProducts = data.products;
            if (Array.isArray(data.operationLogs)) importLogs = data.operationLogs;
          } else {
            showToast('JSON 格式错误：应为产品数组或 {products:[...]} 对象', 'error');
            return;
          }

          // Validate and normalize
          const valid = importProducts.every(item =>
            typeof item === 'object' && item !== null &&
            'name' in item && 'model' in item && 'price' in item
          );

          if (!valid) {
            showToast('数据格式错误：每条记录需包含 name, model, price 字段', 'error');
            return;
          }

          // Merge: replace all（编号由系统自动生成，忽略导入数据中的 id）
          products = importProducts.map(item => {
            // 自定义类别：从导入数据中恢复类别颜色（预设类别颜色由系统固定，无需恢复）
            const cat = item.category || '其他';
            if (!catColors[cat] && item.categoryColor && /^#[0-9A-Fa-f]{6}$/.test(item.categoryColor)) {
              customCatColors[cat] = item.categoryColor;
            }
        return {
          uid: uidSeq++,
          category: cat,
          name: item.name,
          model: item.model,
          currency: currencySymbols[item.currency] ? item.currency : 'USD',
          price: parseFloat(item.price) || 0,
          stock: parseInt(item.stock) || 0,
        };
          });

          // 若导入文件含操作日志则一并恢复（旧格式文件则保留现有日志不被清空）
          if (importLogs !== null) {
            opLogs = importLogs
              .filter(l => l && typeof l.text === 'string')
              .map(l => ({ type: l.type || 'update', text: l.text, time: l.time || '' }));
            logPageNum = 1;
            saveLogs();
          }

          pageNum = 1; // 导入后回到第 1 页
          refreshAll();
          showToast(`已导入 ${products.length} 条产品数据，编号已按顺序重新生成（1 - ${products.length}）`, 'success');
          addLog('import', `导入 ${products.length} 条产品数据（替换原有数据）`);
        } catch (err) {
          showToast('JSON 解析失败：' + err.message, 'error');
        }
        // Reset input so same file can be re-selected
        event.target.value = '';
      };
      reader.readAsText(file);
    }

    // ===== Toast =====
    function showToast(msg, type = 'info') {
      const container = document.getElementById('toastContainer');
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;

      const icons = {
        success: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="#059669" stroke-width="1.5"/><path d="M7 10L9 12L13 8" stroke="#059669" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        error: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="#EF4444" stroke-width="1.5"/><path d="M7 7L13 13M13 7L7 13" stroke="#EF4444" stroke-width="1.5" stroke-linecap="round"/></svg>',
        info: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="#3B82F6" stroke-width="1.5"/><path d="M10 6V10M10 14V14.01" stroke="#3B82F6" stroke-width="1.5" stroke-linecap="round"/></svg>',
      };

      toast.innerHTML = `${icons[type]}<span>${msg}</span>`;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.2s';
        setTimeout(() => toast.remove(), 200);
      }, 3000);
    }

    // ===== Modal 统一管理：仅弹窗内部按钮可关闭 =====
    // 显示弹窗前先关闭其他已打开的弹窗，保证同一时刻只有一个弹窗
    function showModal(id) {
      document.querySelectorAll('.modal-overlay.show').forEach(el => {
        if (el.id !== id) closeModalById(el.id);
      });
      const el = document.getElementById(id);
      if (el) el.classList.add('show');
    }

    // 底层隐藏：不处理业务状态，业务状态由各 close* 函数清理
    function hideModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.remove('show');
    }

    // 弹窗 id → 对应关闭函数（关闭时同步清理 editingUid / deletingUid / purgeIdx / stockAdjustUid 等状态）
    const modalClosers = {
      productModal: closeModal,
      batchAddModal: closeBatchAddModal,
      deleteModal: closeDeleteModal,
      emptyTrashModal: closeEmptyTrashModal,
      purgeTrashModal: closePurgeTrashModal,
      clearLogsModal: closeClearLogsModal,
      resetDataModal: closeResetModal,
      batchDeleteModal: closeBatchDeleteModal,
      batchCatModal: closeBatchCatModal,
      batchPriceModal: closeBatchPriceModal,
      batchStockModal: closeBatchStockModal,
      stockModal: closeStockModal,
    };

    function closeModalById(id) {
      const closer = modalClosers[id];
      if (typeof closer === 'function') closer();
      else hideModal(id);
    }

    // 事件委托：只有点击弹窗内部的关闭按钮（data-close-modal）才会关闭弹窗
    // 点击遮罩空白区、弹窗内容区或按 ESC 均不会关闭弹窗；确认类按钮由各自 confirm*() 处理
    document.addEventListener('click', (e) => {
      if (!(e.target instanceof Element)) return;
      const btn = e.target.closest('[data-close-modal]');
      if (!btn) return;
      const overlay = btn.closest('.modal-overlay.show');
      if (overlay) closeModalById(overlay.id);
    });

    // ===== Inventory Management =====
    let stockAdjustUid = null;
    let stockAdjustType = 'in';

    function getStockStatus(stock, threshold) {
      if (stock === 0) return { cls: 'stock-out', text: '缺货' };
      if (stock < threshold) return { cls: 'stock-low', text: '偏低' };
      return { cls: 'stock-ok', text: '充足' };
    }

    function renderInventory() {
      const threshold = parseInt(document.getElementById('lowStockThreshold').value) || 0;

      // KPIs
      const totalSkus = products.length;
      const totalStock = products.reduce((s, p) => s + (p.stock || 0), 0);
      const lowStock = products.filter(p => { const st = p.stock || 0; return st > 0 && st < threshold; }).length;
      const outStock = products.filter(p => (p.stock || 0) === 0).length;

      document.getElementById('invKpiRow').innerHTML = `
        <div class="inv-kpi-card">
          <div class="inv-kpi-label">产品总数</div>
          <div class="inv-kpi-value" id="invKpiTotal">0</div>
        </div>
        <div class="inv-kpi-card">
          <div class="inv-kpi-label">库存总量</div>
          <div class="inv-kpi-value" id="invKpiStock">0</div>
        </div>
        <div class="inv-kpi-card">
          <div class="inv-kpi-label">低库存预警</div>
          <div class="inv-kpi-value" id="invKpiLow">0</div>
        </div>
        <div class="inv-kpi-card">
          <div class="inv-kpi-label">缺货</div>
          <div class="inv-kpi-value" id="invKpiOut">0</div>
        </div>
      `;
      animateNumber(document.getElementById('invKpiTotal'), totalSkus, 0, '', 0.05);
      animateNumber(document.getElementById('invKpiStock'), totalStock, 0, '', 0.15);
      animateNumber(document.getElementById('invKpiLow'), lowStock, 0, '', 0.25);
      animateNumber(document.getElementById('invKpiOut'), outStock, 0, '', 0.35);

      // Stock status filter
      const filterEl = document.getElementById('invStatusFilter');
      const statusFilter = filterEl ? filterEl.value : 'all';

      // Stock table
      const tbody = document.getElementById('invTableBody');
      if (products.length === 0) {
        tbody.innerHTML = '<div style="text-align:center;padding:48px 0;color:var(--text-muted);font-size:14px">暂无产品数据</div>';
        renderInvPagination(0, 1);
        return;
      }

      const rows = products.filter(p => {
        if (statusFilter === 'all') return true;
        return getStockStatus(p.stock || 0, threshold).text === statusFilter;
      });

      // 分页计算
      const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
      if (invPageNum > totalPages) invPageNum = totalPages;
      if (invPageNum < 1) invPageNum = 1;
      const pageItems = rows.slice((invPageNum - 1) * pageSize, invPageNum * pageSize);

      if (rows.length === 0) {
        tbody.innerHTML = '<div style="text-align:center;padding:48px 0;color:var(--text-muted);font-size:14px">当前筛选条件下没有匹配的产品</div>';
        renderInvPagination(0, 1);
        return;
      }

      tbody.innerHTML = pageItems.map(p => {
        const stock = p.stock || 0;
        const st = getStockStatus(stock, threshold);
        return `
          <div class="inv-table-row">
            <span class="inv-col-id">${getProductNo(p)}</span>
            <span class="inv-col-name" title="${p.name}">${p.name}</span>
            <span class="inv-col-model">${p.model}</span>
            <span class="inv-col-stock">${stock}</span>
            <span class="inv-col-status"><span class="stock-badge ${st.cls}">${st.text}</span></span>
            <span class="inv-col-actions">
              <button class="btn-stock-in" onclick="openStockModal(${p.uid}, 'in')">入库</button>
              <button class="btn-stock-out" onclick="openStockModal(${p.uid}, 'out')">出库</button>
            </span>
          </div>`;
      }).join('');

      renderInvPagination(rows.length, totalPages);
    }

    // ===== 库存清单分页（与商品页共用同一套分页功能：pageSize + 每页显示下拉） =====
    function renderInvPagination(total, totalPages) {
      const el = document.getElementById('invPagination');
      if (!el) return;
      if (total <= pageSize) {
        el.innerHTML = (total === 0 ? '' : `<span class="page-info">共 ${total} 件产品</span>`) + pageSizeSelectHtml();
        return;
      }
      let pageBtns = [];
      const addPage = (n) => pageBtns.push(
        `<button class="page-btn ${n === invPageNum ? 'active' : ''}" onclick="goToInvPage(${n})">${n}</button>`
      );
      if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) addPage(i);
      } else {
        addPage(1);
        if (invPageNum > 3) pageBtns.push('<span class="page-ellipsis">…</span>');
        for (let i = Math.max(2, invPageNum - 1); i <= Math.min(totalPages - 1, invPageNum + 1); i++) addPage(i);
        if (invPageNum < totalPages - 2) pageBtns.push('<span class="page-ellipsis">…</span>');
        addPage(totalPages);
      }
      el.innerHTML = `
        <button class="page-btn page-nav" ${invPageNum === 1 ? 'disabled' : ''} onclick="goToInvPage(${invPageNum - 1})">‹ 上一页</button>
        ${pageBtns.join('')}
        <button class="page-btn page-nav" ${invPageNum === totalPages ? 'disabled' : ''} onclick="goToInvPage(${invPageNum + 1})">下一页 ›</button>
        <span class="page-info">共 ${total} 件 · 第 ${invPageNum}/${totalPages} 页 · 每页 ${pageSize} 件</span>` + pageSizeSelectHtml();
    }

    function goToInvPage(n) {
      invPageNum = n;
      renderInventory();
      const c = document.querySelector('.inv-table-container');
      if (c) c.scrollTop = 0;
    }

    function onInvFilterChange() {
      invPageNum = 1;
      renderInventory();
    }

    function openStockModal(uid, type) {
      const p = products.find(x => x.uid === uid);
      if (!p) return;
      stockAdjustUid = uid;
      setStockType(type);
      document.getElementById('stockProductName').textContent = p.name;
      document.getElementById('stockCurrent').textContent = (p.stock || 0);
      document.getElementById('stockAdjustQty').value = 1;
      showModal('stockModal');
      document.getElementById('stockAdjustQty').focus();
    }

    function setStockType(type) {
      stockAdjustType = type;
      document.getElementById('stockModalTitle').textContent = type === 'in' ? '入库' : '出库';
      document.getElementById('stockTypeIn').classList.toggle('active', type === 'in');
      document.getElementById('stockTypeOut').classList.toggle('active', type === 'out');
    }

    function closeStockModal() {
      hideModal('stockModal');
      stockAdjustUid = null;
    }

    function confirmStockAdjust() {
      if (!stockAdjustUid) return;
      const p = products.find(x => x.uid === stockAdjustUid);
      if (!p) return;
      const qty = parseInt(document.getElementById('stockAdjustQty').value);
      if (!qty || qty < 1) { showToast('请输入有效数量', 'error'); return; }

      const oldStock = p.stock || 0;
      if (stockAdjustType === 'in') {
        p.stock = oldStock + qty;
        addLog('edit', `入库「${p.name}」+${qty}（库存 ${oldStock} \u2192 ${p.stock}）`);
        showToast(`入库成功：${p.name} +${qty}`, 'success');
      } else {
        if (qty > oldStock) { showToast(`库存不足，当前仅 ${oldStock} 件`, 'error'); return; }
        p.stock = oldStock - qty;
        addLog('edit', `出库「${p.name}」-${qty}（库存 ${oldStock} \u2192 ${p.stock}）`);
        showToast(`出库成功：${p.name} -${qty}`, 'success');
      }
      closeStockModal();
      renderInventory();
      renderTable();
      saveProducts();   // 入库/出库后持久化
    }


    // ===== Operation Log =====
    let opLogs = [];
    const LOG_PAGE_SIZE = 20;
    let logPageNum = 1;

    function addLog(type, text) {
      const now = new Date();
      const pad = n => String(n).padStart(2, '0');
      const time = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      opLogs.unshift({ type, text, time });
      logPageNum = 1; // 新日志在顶部，回到第 1 页
      saveLogs();     // 每次操作后立即持久化，刷新不丢失
    }

    function renderLogs() {
      const wrap = document.getElementById('logList');
      if (opLogs.length === 0) {
        wrap.innerHTML = '<div class="log-empty">暂无操作记录</div>';
        document.getElementById('logPagination').innerHTML = '';
        return;
      }
      const totalPages = Math.max(1, Math.ceil(opLogs.length / LOG_PAGE_SIZE));
      if (logPageNum > totalPages) logPageNum = totalPages;
      if (logPageNum < 1) logPageNum = 1;
      const pageItems = opLogs.slice((logPageNum - 1) * LOG_PAGE_SIZE, logPageNum * LOG_PAGE_SIZE);
      const icons = { add: '+', edit: '\u270E', delete: '\u2716', export: '\u2197', import: '\u2198' };
      wrap.innerHTML = pageItems.map(log => `
        <div class="log-item">
          <div class="log-icon ${log.type}">${icons[log.type] || '\u00B7'}</div>
          <div class="log-content">
            <div class="log-text">${log.text}</div>
            <div class="log-time">${log.time}</div>
          </div>
        </div>
      `).join('');
      renderLogPagination(totalPages);
    }

    function renderLogPagination(totalPages) {
      const el = document.getElementById('logPagination');
      if (opLogs.length <= LOG_PAGE_SIZE) {
        el.innerHTML = opLogs.length === 0 ? '' : `<span class="page-info">共 ${opLogs.length} 条记录</span>`;
        return;
      }
      let pageBtns = [];
      const addPage = (n) => pageBtns.push(
        `<button class="page-btn ${n === logPageNum ? 'active' : ''}" onclick="goToLogPage(${n})">${n}</button>`
      );
      if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) addPage(i);
      } else {
        addPage(1);
        if (logPageNum > 3) pageBtns.push('<span class="page-ellipsis">\u2026</span>');
        for (let i = Math.max(2, logPageNum - 1); i <= Math.min(totalPages - 1, logPageNum + 1); i++) addPage(i);
        if (logPageNum < totalPages - 2) pageBtns.push('<span class="page-ellipsis">\u2026</span>');
        addPage(totalPages);
      }
      el.innerHTML = `
        <button class="page-btn page-nav" ${logPageNum === 1 ? 'disabled' : ''} onclick="goToLogPage(${logPageNum - 1})">\u2039 上一页</button>
        ${pageBtns.join('')}
        <button class="page-btn page-nav" ${logPageNum === totalPages ? 'disabled' : ''} onclick="goToLogPage(${logPageNum + 1})">下一页 \u203A</button>
        <span class="page-info">共 ${opLogs.length} 条 \u00B7 第 ${logPageNum}/${totalPages} 页 \u00B7 每页 ${LOG_PAGE_SIZE} 条</span>`;
    }

    function goToLogPage(n) {
      logPageNum = n;
      renderLogs();
      document.getElementById('logList').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function clearLogs() {
      if (opLogs.length === 0) { showToast('日志已经是空的', 'info'); return; }
      showModal('clearLogsModal');
    }
    function closeClearLogsModal() {
      hideModal('clearLogsModal');
    }
    function confirmClearLogs() {
      opLogs = [];
      logPageNum = 1;
      saveLogs();     // 清空结果同样持久化
      renderLogs();
      showToast('操作日志已清空', 'success');
      closeClearLogsModal();
    }

    // ===== Init =====
    loadProducts();    // 优先读取本地持久化数据，无则用种子数据
    loadLogs();        // 恢复操作日志，避免刷新后清空
    showPage(getSavedPage());   // 恢复上次停留页面，刷新不再跳回商品管理
    refreshAll();

    document.getElementById('aboutYear').textContent = new Date().getFullYear();

