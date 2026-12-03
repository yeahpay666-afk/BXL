/* 我的待办共享演示数据：首页概览与「我的待办」页共用，保证三 Tab 计数一致 */
window.TODO_DATA = (function () {
  var DATA = [
    // ---- 待我处理 ----
    { id: 'p1', tab: 'pending', title: '供应商准入资质审批', docNo: 'OA-2026-11-0801', type: '采购', sys: 'OA', node: '法务审核', person: '王强', dept: '采购中心', initiator: '王强', amount: '', sub: '11-22 16:30', waitText: '3 天', waitMin: 4320, waitLevel: 'timeout', status: '待我审批' },
    { id: 'p2', tab: 'pending', title: '差旅费用报销单', docNo: 'MX-20261123-0017', type: '费用报销', sys: '每刻', node: '财务复核', person: '何璐', dept: '财务部', initiator: '何璐', amount: '980.00', sub: '11-23 09:05', waitText: '2 天 6 小时', waitMin: 3240, waitLevel: 'timeout', status: '待我审批' },
    { id: 'p3', tab: 'pending', title: '员工培训费用报销', docNo: 'MX-20261122-0005', type: '费用报销', sys: '每刻', node: '部门负责人审批', person: '赵敏', dept: '人力资源部', initiator: '赵敏', amount: '1,260.00', sub: '11-23 11:22', waitText: '2 天 4 小时', waitMin: 3120, waitLevel: 'timeout', status: '待我审批' },
    { id: 'p4', tab: 'pending', title: '客户招待费报销', docNo: 'MX-20261124-0033', type: '费用报销', sys: '每刻', node: '部门负责人审批', person: '郑涛', dept: '销售部', initiator: '郑涛', amount: '2,180.00', sub: '11-23 15:20', waitText: '2 天 1 小时', waitMin: 2940, waitLevel: 'timeout', status: '待我审批' },
    { id: 'p5', tab: 'pending', title: '项目费用预支申请', docNo: 'MX-20261124-0042', type: '费用报销', sys: '每刻', node: '分管副总审批', person: '周航', dept: '研发中心', initiator: '周航', amount: '15,000.00', sub: '11-24 08:30', waitText: '1 天 8 小时', waitMin: 1920, waitLevel: 'near', status: '待我审批' },
    { id: 'p6', tab: 'pending', title: '年度框架采购合同审批', docNo: 'OA-2026-11-0871', type: '合同', sys: 'OA', node: '法务审核', person: '陈曦', dept: '法务部', initiator: '陈曦', amount: '', sub: '11-24 14:02', waitText: '1 天 2 小时', waitMin: 1560, waitLevel: 'near', status: '待阅' },
    { id: 'p7', tab: 'pending', title: '设备维修付款申请', docNo: 'MX-20261123-0009', type: '付款申请', sys: '每刻', node: '财务负责人', person: '马俊', dept: '生产中心', initiator: '马俊', amount: '46,500.00', sub: '11-24 10:48', waitText: '1 天 2 小时', waitMin: 1560, waitLevel: 'near', status: '待我审批' },
    { id: 'p8', tab: 'pending', title: '供应商付款申请单', docNo: 'MX-20261124-0011', type: '付款申请', sys: '每刻', node: '财务复核', person: '王强', dept: '采购中心', initiator: '王强', amount: '128,000.00', sub: '11-24 17:40', waitText: '22 小时', waitMin: 1320, waitLevel: 'normal', status: '待我审批' },
    { id: 'p9', tab: 'pending', title: '包装材料采购申请', docNo: 'MX-20261125-0006', type: '采购', sys: '每刻', node: '部门负责人审批', person: '刘敏', dept: '采购中心', initiator: '刘敏', amount: '8,600.00', sub: '11-25 09:20', waitText: '5 小时', waitMin: 300, waitLevel: 'normal', status: '待我审批' },
    { id: 'p10', tab: 'pending', title: '员工入职流程', docNo: 'OA-2026-11-0902', type: '人事', sys: 'OA', node: '人事专员', person: '李娜', dept: '人力资源部', initiator: '李娜', amount: '', sub: '11-25 08:40', waitText: '6 小时', waitMin: 360, waitLevel: 'normal', status: '待我审批' },
    { id: 'p11', tab: 'pending', title: '印刷油墨采购申请', docNo: 'OA-2026-11-0890', type: '采购', sys: 'OA', node: '财务复核', person: '赵敏', dept: '生产中心', initiator: '赵敏', amount: '23,800.00', sub: '11-24 15:10', waitText: '18 小时', waitMin: 1080, waitLevel: 'normal', status: '待我审批' },
    { id: 'p12', tab: 'pending', title: '设备租赁合同审批', docNo: 'OA-2026-11-0855', type: '合同', sys: 'OA', node: '法务审核', person: '周航', dept: '法务部', initiator: '周航', amount: '', sub: '11-24 11:30', waitText: '22 小时', waitMin: 1320, waitLevel: 'normal', status: '待我审批' },
    { id: 'p13', tab: 'pending', title: '年度框架协议评审', docNo: 'HT-2026-11-0891', instanceId: 'PI-20261127-0012', type: '合同评审', sys: '中台', node: '法务会签', person: '王强', dept: '法务部', initiator: '李娜', amount: '', sub: '11-27 09:20', waitText: '4 小时', waitMin: 240, waitLevel: 'normal', status: '待我审批' },
    { id: 'p14', tab: 'pending', title: '客户拜访差旅预支', docNo: 'FY-2026-0451', instanceId: 'PI-20261127-0011', type: '费用预支', sys: '中台', node: '财务审核', person: '赵磊', dept: '财务部', initiator: '赵磊', amount: '15,000.00', sub: '11-27 08:40', waitText: '5 小时', waitMin: 300, waitLevel: 'normal', status: '待我审批' },
    { id: 'p15', tab: 'pending', title: '合同用印申请', docNo: 'YY-2026-0233', instanceId: 'PI-20261127-0010', type: '用印申请', sys: '中台', node: '部门审核', person: '刘洋', dept: '商务部', initiator: '刘洋', amount: '', sub: '11-26 17:30', waitText: '20 小时', waitMin: 1200, waitLevel: 'near', status: '待我审批' },
    { id: 'p16', tab: 'pending', title: '年度框架协议评审（传阅）', docNo: 'HT-2026-11-0892', type: '合同评审', sys: '中台', node: '法务会签', person: '王强', dept: '法务部', initiator: '李娜', amount: '', sub: '11-27 10:10', waitText: '3 小时', waitMin: 180, waitLevel: 'normal', status: '待阅' },
  
    // ---- 我提交的 ----
    { id: 'm1', tab: 'mine', title: '差旅报销单', docNo: 'MX-20261125-0011', type: '费用报销', sys: '每刻', node: '部门负责人审批', person: '张磊', dept: '市场部', initiator: '张建国', amount: '3,200.00', sub: '11-25 09:12', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-25 10:05', status: '审批中' },
    { id: 'm2', tab: 'mine', title: '客户合同用印申请', docNo: 'OA-2026-11-0763', type: '合同', sys: 'OA', node: '法务审核', person: '陈曦', dept: '法务部', initiator: '张建国', amount: '', sub: '11-21 10:15', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-24 16:20', status: '审批中' },
    { id: 'm3', tab: 'mine', title: '项目付款申请单', docNo: 'MX-20261120-0022', type: '付款申请', sys: '每刻', node: '财务复核', person: '财务共享中心', dept: '', initiator: '张建国', amount: '260,000.00', sub: '11-20 14:30', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-24 09:40', status: '审批中' },
    { id: 'm4', tab: 'mine', title: '采购订单审批', docNo: 'OA-2026-11-0705', type: '采购', sys: 'OA', node: '已完成', person: '', dept: '', initiator: '张建国', amount: '32,000.00', sub: '11-18 09:00', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-18 16:42', status: '已通过' },
    { id: 'm5', tab: 'mine', title: '市场活动费用报销', docNo: 'MX-20261115-0018', type: '费用报销', sys: '每刻', node: '已完成', person: '', dept: '', initiator: '张建国', amount: '12,400.00', sub: '11-15 11:20', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-17 10:08', status: '已通过' },
    { id: 'm6', tab: 'mine', title: '员工调岗审批', docNo: 'OA-2026-11-0650', type: '人事', sys: 'OA', node: '已退回发起人', person: '', dept: '', initiator: '张建国', amount: '', sub: '11-13 15:40', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-14 09:30', status: '已驳回' },
    { id: 'm7', tab: 'mine', title: '差旅费用报销单', docNo: 'MX-20261112-0007', type: '费用报销', sys: '每刻', node: '已完成', person: '', dept: '', initiator: '张建国', amount: '4,600.00', sub: '11-12 08:50', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-13 14:02', status: '已通过' },
    { id: 'm8', tab: 'mine', title: '办公租赁付款申请', docNo: 'MX-20261110-0002', type: '付款申请', sys: '每刻', node: '已撤回', person: '', dept: '', initiator: '张建国', amount: '18,000.00', sub: '11-10 16:10', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-10 17:05', status: '已撤回' },
    { id: 'm9', tab: 'mine', title: '项目预算追加申请', docNo: 'OA-2026-11-0588', type: '预算', sys: 'OA', node: '已完成', person: '', dept: '', initiator: '张建国', amount: '', sub: '11-08 10:20', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-25 09:30', status: '已通过' },
    { id: 'm10', tab: 'mine', title: '供应商准入申请', docNo: 'OA-2026-11-0521', type: '采购', sys: 'OA', node: '已完成', person: '', dept: '', initiator: '张建国', amount: '', sub: '11-05 09:10', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-07 15:20', status: '已通过' },
    { id: 'm12', tab: 'mine', title: '供应商引入评审', docNo: 'GY-2026-11-0078', type: '供应商准入', sys: '中台', node: '质量部审核', person: '周敏', dept: '质量部', initiator: '张建国', amount: '', sub: '11-26 10:20', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-27 09:05', status: '审批中' },
  
    // ---- 已办事项（近 90 天，我处理过的）----
    { id: 'd1', tab: 'done', title: '客户合同用印申请', docNo: 'OA-2026-11-0740', type: '合同', sys: 'OA', node: '法务审核', person: '', dept: '', initiator: '张建国', amount: '', sub: '11-14 09:00', handleTime: '11-14 15:20', status: '已同意', docStatus: '已通过', srcStatus: '已归档' },
    { id: 'd2', tab: 'done', title: '差旅费用报销单', docNo: 'MX-20261112-0014', type: '报销申请单', sys: '每刻', node: '财务复核', person: '', dept: '', initiator: '李思远', amount: '2,860.00', sub: '11-12 10:30', handleTime: '11-13 09:05', status: '已同意', docStatus: '已通过', srcStatus: '已结束' },
    { id: 'd3', tab: 'done', title: '员工入职流程', docNo: 'OA-2026-11-0688', type: '人事管理类', sys: 'OA', node: '人事专员', person: '', dept: '', initiator: '陈雨欣', amount: '', sub: '11-11 14:00', handleTime: '11-12 11:40', status: '已同意', docStatus: '审批中', srcStatus: '未归档' },
    { id: 'd4', tab: 'done', title: '供应商准入资质审批', docNo: 'OA-2026-11-0662', type: '资源开发/管理类', sys: 'OA', node: '法务审核', person: '', dept: '', initiator: '王强', amount: '', sub: '11-09 09:20', handleTime: '11-09 16:10', status: '已驳回', docStatus: '已驳回', srcStatus: '被退回' },
    { id: 'd5', tab: 'done', title: '采购付款申请单', docNo: 'MX-20261106-0008', type: '对公支付单', sys: '每刻', node: '财务负责人', person: '', dept: '', initiator: '马俊', amount: '56,000.00', sub: '11-06 15:30', handleTime: '11-07 10:20', status: '已同意', docStatus: '已通过', srcStatus: '已结束' },
    { id: 'd6', tab: 'done', title: '年度框架采购合同审批', docNo: 'OA-2026-11-0601', type: '法务类', sys: 'OA', node: '法务审核', person: '', dept: '', initiator: '陈曦', amount: '', sub: '11-04 11:10', handleTime: '11-05 09:50', status: '已阅', docStatus: '审批中', srcStatus: '已传阅' },
    { id: 'd7', tab: 'done', title: '采购订单审批', docNo: 'OA-2026-11-0722', type: '业务类', sys: 'OA', node: '采购总监', person: '', dept: '', initiator: '刘敏', amount: '86,000.00', sub: '11-10 10:00', handleTime: '11-10 15:30', status: '已退回', docStatus: '审批中', srcStatus: '已退回上一节点' },
    { id: 'd8', tab: 'done', title: '合同付款申请', docNo: 'OA-2026-11-0588', type: '财务审批类', sys: 'OA', node: '财务经理', person: '', dept: '', initiator: '张建国', amount: '240,000.00', sub: '11-06 09:20', handleTime: '11-06 14:10', status: '已转办', docStatus: '审批中', srcStatus: '已转办给财务总监' },
    { id: 'd9', tab: 'done', title: '合同评审-年度框架协议', docNo: 'HT-2026-11-0862', type: '合同评审', sys: '中台', node: '法务会签', person: '', dept: '', initiator: '陈曦', amount: '', sub: '11-14 09:30', handleTime: '11-14 15:20', status: '已同意', docStatus: '已通过', srcStatus: '已结束' }
  ];
  
  // 业务单号关联：同一业务单号只保留最新一条（撤回后重新提交的场景）
  DATA.forEach(function (it) {
    it.bizNo = it.bizNo || it.docNo;
    if (!it.srcStatus) {
      it.srcStatus = it.status === '已通过' ? (it.sys === 'OA' ? '已归档' : '已结束') : it.status;
    }
  });
  DATA.find(function (it) { return it.id === 'm8'; }).bizNo = 'BIZ-2026-1108';
  DATA.push({ id: 'm11', tab: 'mine', bizNo: 'BIZ-2026-1108', title: '办公租赁付款申请', docNo: 'MX-20261126-0003', type: '对公支付单', sys: '每刻', node: '财务复核', person: '财务共享中心', dept: '', initiator: '张建国', amount: '18,000.00', sub: '11-26 09:10', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-26 09:40', status: '审批中', srcStatus: '待办中' });
  return DATA;
})();

/* 同一业务单号只保留最新一条（撤回后重新提交等场景），首页与列表页共用同一口径 */
window.todoListOf = function (tab, me) {
  me = me || window.todoMe();
  var map = {};
  window.TODO_DATA.filter(function (item) {
    if (item.tab !== tab) return false;
    if (tab === 'pending') return item.person === me;
    if (tab === 'mine') return item.initiator === me;
    if (tab === 'done') return (item.handler || '张建国') === me;
    return true;
  }).forEach(function (item) {
    /* 待办按处理人区分任务，会签场景同一单据存在多条并行待办 */
    var key = (item.bizNo || item.docNo) + (tab === 'pending' ? '|' + (item.person || '') : '');
    var curT = item.lastUpdate || item.handleTime || item.sub;
    var prev = map[key];
    var prevT = prev ? (prev.lastUpdate || prev.handleTime || prev.sub) : '';
    if (!prev || curT > prevT) map[key] = item;
  });
  return Object.keys(map).map(function (k) { return map[k]; });
};

/* 与列表页一致的排序：待办按等待时长降序，我发起 / 已办按更新时间降序 */
window.todoSorted = function (tab) {
  var rows = window.todoListOf(tab);
  rows.sort(function (a, b) {
    if (tab === 'pending') return b.waitMin - a.waitMin;
    var at = a.lastUpdate || a.handleTime || a.sub;
    var bt = b.lastUpdate || b.handleTime || b.sub;
    return bt.localeCompare(at);
  });
  return rows;
};

/* ===== 中台 BPM：我发起 / 已办补充各状态单据，保证流程闭环 ===== */
(function () {
  var extra = [
    { id: 'm13', tab: 'mine', title: '客户拜访差旅预支', docNo: 'FY-2026-0462', type: '费用预支', sys: '中台', node: '财务审核', person: '张建国', dept: '财务部', initiator: '张建国', amount: '12,600.00', sub: '11-25 14:10', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-26 09:30', status: '已驳回', docStatus: '已驳回', srcStatus: '被驳回' },
    { id: 'm14', tab: 'mine', title: '销售合同用印申请', docNo: 'YY-2026-0241', type: '用印申请', sys: '中台', node: '已完成', person: '', dept: '', initiator: '张建国', amount: '', sub: '11-24 09:20', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-25 16:40', status: '已通过', docStatus: '已通过', srcStatus: '已结束' },
    { id: 'm15', tab: 'mine', title: '印章借用登记', docNo: 'JY-2026-0115', type: '印章借用', sys: '中台', node: '已撤回', person: '', dept: '', initiator: '张建国', amount: '', sub: '11-21 13:30', waitText: '—', waitMin: 0, waitLevel: 'normal', lastUpdate: '11-21 15:10', status: '已撤回', docStatus: '已撤回', srcStatus: '已撤回' },
    { id: 'd10', tab: 'done', title: '年度框架协议评审', docNo: 'HT-2026-11-0880', type: '合同评审', sys: '中台', node: '法务会签', person: '', dept: '', initiator: '李娜', amount: '', sub: '11-20 10:00', handleTime: '11-21 11:20', status: '已驳回', docStatus: '已驳回', srcStatus: '已驳回' },
    { id: 'd11', tab: 'done', title: '供应商准入资料补充', docNo: 'GY-2026-11-0081', type: '供应商准入', sys: '中台', node: '质量部审核', person: '', dept: '', initiator: '王强', amount: '', sub: '11-19 09:40', handleTime: '11-20 14:05', status: '已退回', docStatus: '审批中', srcStatus: '已退回上一节点' },
    { id: 'd12', tab: 'done', title: '合同用印申请', docNo: 'YY-2026-0229', type: '用印申请', sys: '中台', node: '部门审核', person: '', dept: '', initiator: '刘洋', amount: '', sub: '11-18 15:10', handleTime: '11-18 17:30', status: '已转办', docStatus: '审批中', srcStatus: '已转办给陈曦' },
    { id: 'd13', tab: 'done', title: '部门团建费用预支', docNo: 'FY-2026-0448', type: '费用预支', sys: '中台', node: '财务审核', person: '', dept: '', initiator: '孙悦', amount: '6,800.00', sub: '11-17 11:00', handleTime: '11-17 15:20', status: '已阅', docStatus: '审批中', srcStatus: '已传阅' }
  ];
  extra.forEach(function (it) {
    it.bizNo = it.docNo;
    window.TODO_DATA.push(it);
  });
})();

/* ===== 中台 BPM：详情数据（表单字段 / 审批流程 / 修改记录 / 附件） ===== */
function todoBuildFlow(it) {
  var who = it.initiator || '发起人';
  var nodes = [{ name: '发起审批', by: who, avatar: String(who).slice(0, 1), action: '提交单据', state: 'done', time: it.sub || '' }];
  var st = it.status;
  if (st === '已撤回') {
    nodes.push({ name: '发起人撤销', by: who, avatar: String(who).slice(0, 1), action: '撤销单据', state: 'revoke', time: it.lastUpdate || '' });
    return nodes;
  }
  var cur = it.node || '审批';
  var running = (st === '审批中' || st === '待我审批' || st === '待阅');
  if (running) {
    nodes.push({ name: '部门负责人审批', by: '李娜', avatar: '李', action: '审批通过', state: 'done', time: '11-26 10:20' });
    nodes.push({
      name: cur,
      by: it.person || '待处理',
      avatar: String(it.person || '待').slice(0, 1),
      action: st === '待我审批' ? '待我审批' : (st === '待阅' ? '待阅' : '审批中'),
      state: 'current',
      time: ''
    });
    nodes.push({ name: '抄送归档', by: '', avatar: '', action: '待到达', state: 'wait', time: '' });
    return nodes;
  }
  var bad = (st === '已驳回' || st === '已退回');
  nodes.push({ name: '部门负责人审批', by: '李娜', avatar: '李', action: '审批通过', state: 'done', time: '11-26 10:20' });
  nodes.push({
    name: cur === '已完成' ? '法务会签' : cur,
    by: it.person || '陈曦',
    avatar: String(it.person || '陈').slice(0, 1),
    action: st,
    state: bad ? 'back' : 'done',
    time: it.handleTime || ''
  });
  if (st === '已通过' || st === '已同意' || st === '已阅') {
    nodes.push({ name: '抄送归档', by: '', avatar: '', action: '已归档', state: 'done', time: it.handleTime || '' });
  }
  return nodes;
}

function todoBuildModify(it) {
  var st = it.status;
  if (st !== '已驳回' && st !== '已退回' && st !== '审批中') return [];
  return [
    { by: it.initiator || '发起人', time: it.sub || '', field: '申请金额', from: '10,000.00', to: it.amount || '12,600.00' },
    { by: it.initiator || '发起人', time: it.sub || '', field: '附件', from: '—', to: '业务说明.pdf' }
  ];
}

window.todoEnsureDetail = function (it) {
  if (!it || it.sys !== '中台') return it;
  if (!it.form) {
    it.form = [
      { label: '申请事由', value: it.title },
      { label: '业务单号', value: it.docNo },
      { label: '申请金额', value: it.amount ? '¥ ' + it.amount : '—' },
      { label: '所属部门', value: it.dept || '—' },
      { label: '期望完成时间', value: '2026-11-30' },
      { label: '备注', value: '按业务需要提交，请审批。' }
    ];
  }
  if (!it.flow) it.flow = todoBuildFlow(it);
  if (!it.modify) it.modify = todoBuildModify(it);
  if (!it.attachments) {
    it.attachments = [{ name: '业务说明.pdf', size: '245 KB', by: it.initiator || '发起人', time: it.sub || '' }];
  }
  return it;
};

/* ===== 当前身份（原型演示，可在页头切换） ===== */
window.TODO_PEOPLE = ['张建国', '李娜', '王强', '陈曦'];
window.todoMe = function () {
  try { return localStorage.getItem('bxl_identity') || '张建国'; } catch (e) { return '张建国'; }
};
window.todoSetMe = function (name) {
  try { localStorage.setItem('bxl_identity', name); } catch (e) {}
  location.reload();
};
window.todoToggleId = function (e) {
  if (e) e.stopPropagation();
  var m = document.getElementById('idMenu');
  if (m) m.classList.toggle('show');
};
window.todoInitId = function () {
  var me = window.todoMe();
  var a = document.getElementById('idAvatar');
  var l = document.getElementById('idLabel');
  var m = document.getElementById('idMenu');
  if (a) a.textContent = me.slice(0, 1);
  if (l) l.textContent = me;
  if (m) {
    Array.prototype.forEach.call(m.children, function (el) {
      el.classList.toggle('on', el.getAttribute('data-name') === me);
    });
    document.addEventListener('click', function () { m.classList.remove('show'); });
  }
};
/* 待我审批的单据处理人即当前演示用户；已办默认由张建国处理 */
window.TODO_DATA.forEach(function (it) {
  if (it.tab === 'pending') it.person = '张建国';
  if (it.tab === 'done') it.handler = it.handler || '张建国';
});

/* ===== 本地变更：办理 / 撤回 / 重新提交后跨页面同步 ===== */
(function () {
  var KEY = 'bxl_todo_changes_v2';
  var map = {};
  try { map = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { map = {}; }
  var seedIds = {};
  window.TODO_DATA.forEach(function (it) {
    seedIds[it.id] = true;
    if (!map[it.id]) return;
    Object.keys(map[it.id]).forEach(function (k) { it[k] = map[it.id][k]; });
  });
  /* 流程中心新发起的单据不在种子数据内，按保存记录直接追加 */
  Object.keys(map).forEach(function (id) {
    if (seedIds[id] || !map[id] || !map[id].tab) return;
    window.TODO_DATA.push(map[id]);
  });
  /* 兼容历史本地数据：旧状态「已撤销」统一为「已撤回」 */
  window.TODO_DATA.forEach(function (it) {
    ['status', 'docStatus'].forEach(function (k) {
      if (it[k] === '已撤销') it[k] = '已撤回';
    });
  });
  /* 驳回重提：生成新实例，原实例保留（1 单据 : N 实例） */
window.todoResubmit = function (item) {
  if (!item) return null;
  var now = new Date();
  var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
  var md = pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  var hm = pad(now.getHours()) + ':' + pad(now.getMinutes());
  var instNo = 'PI-' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + '-' + String(Math.floor(Math.random() * 9000) + 1000);
  var copy = JSON.parse(JSON.stringify(item));
  copy.id = 'r' + Date.now();
  copy.instNo = instNo;
  copy.prevInstNo = item.instNo || '';
  copy.bizNo = item.bizNo || item.docNo;
  copy.status = '审批中';
  copy.docStatus = '审批中';
  copy.srcStatus = '待办中';
  copy.node = '部门审核';
  copy.person = '李娜';
  copy.sub = md + ' ' + hm;
  copy.lastUpdate = md + ' ' + hm;
  copy.waitText = '—';
  copy.waitMin = 0;
  copy.unread = false;
  copy.tag = '';
  copy.flow = null;
  copy.form = null;
  copy.modify = null;
  window.TODO_SAVE_ITEM(copy);
  window.TODO_DATA.push(copy);
  /* 原实例标记去向，便于追溯；不改变其状态与最后更新时间 */
  item.resubmittedTo = instNo;
  window.TODO_SAVE_ITEM(item);
  return copy;
};

window.TODO_SAVE_ITEM = function (it) {
    try {
      var all = JSON.parse(localStorage.getItem(KEY) || '{}');
      all[it.id] = it;
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch (e) {}
  };
  /* ===== 流程实例 / 归档跨页共享存储 ===== */
  var IKEY = 'bxl_flow_instances_v1';
  var AKEY = 'bxl_flow_archives_v1';
  var readStore = function (k) {
    try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; }
  };
  var writeStore = function (k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  };
  window.TODO_GET_INSTANCES = function () { return readStore(IKEY); };
  window.TODO_SAVE_INSTANCE = function (inst) {
    if (!inst || !inst.id) return;
    var all = readStore(IKEY);
    all[inst.id] = inst;
    writeStore(IKEY, all);
  };
  window.TODO_GET_ARCHIVES = function () { return readStore(AKEY); };
  window.TODO_SAVE_ARCHIVE = function (a) {
    if (!a || !a.id) return;
    var all = readStore(AKEY);
    all[a.id] = a;
    writeStore(AKEY, all);
  };
  /* ===== 操作日志跨页共享存储（追加写，不覆盖） ===== */
  var AUKEY = 'bxl_audit_logs_v1';
  window.TODO_GET_AUDIT = function () {
    try { return JSON.parse(localStorage.getItem(AUKEY) || '[]') || []; } catch (e) { return []; }
  };
  window.TODO_APPEND_AUDIT = function (entry) {
    if (!entry || !entry.id) return;
    try {
      var all = window.TODO_GET_AUDIT();
      all.unshift(entry);
      localStorage.setItem(AUKEY, JSON.stringify(all.slice(0, 500)));
    } catch (e) {}
  };
  /* ===== 新建单据草稿 ===== */
  var DKEY = 'bxl_flow_drafts_v1';
  window.TODO_GET_DRAFTS = function () { return readStore(DKEY); };
  window.TODO_GET_DRAFT = function (id) {
    var all = readStore(DKEY);
    return all[id] || null;
  };
  window.TODO_SAVE_DRAFT = function (d) {
    if (!d || !d.id) return;
    var all = readStore(DKEY);
    all[d.id] = d;
    writeStore(DKEY, all);
  };
  window.TODO_DELETE_DRAFT = function (id) {
    var all = readStore(DKEY);
    if (all[id]) { delete all[id]; writeStore(DKEY, all); }
  };
  window.TODO_DELETE_ITEM = function (id) {
    if (!id) return;
    try {
      var all = JSON.parse(localStorage.getItem(KEY) || '{}');
      if (all[id]) { delete all[id]; localStorage.setItem(KEY, JSON.stringify(all)); }
    } catch (e) {}
    for (var i = window.TODO_DATA.length - 1; i >= 0; i--) {
      if (window.TODO_DATA[i].id === id) window.TODO_DATA.splice(i, 1);
    }
  };
  window.TODO_RESET = function () {
    try {
      localStorage.removeItem(KEY);
      localStorage.removeItem(IKEY);
      localStorage.removeItem(AKEY);
      localStorage.removeItem(AUKEY);
      localStorage.removeItem(DKEY);
    } catch (e) {}
    location.reload();
  };
})();
