/**
 * 数据统计模块
 */

// Storage 对象由 main.js 统一管理，此处直接使用全局对象 window.Storage
// 注意：由于 ES6 模块加载顺序，直接使用 window.Storage，而不是创建本地常量

export const StatsModule = {
  STATION_TIME: 3,
  PEAK_MORNING_START: 420,
  PEAK_MORNING_END: 540,
  PEAK_EVENING_START: 1020,
  PEAK_EVENING_END: 1140,

  render() {
    const routes = window.Storage.getRoutes();
    const vehicles = window.Storage.getVehicles();

    // 1. 基础统计
    const totalRoutes = routes.length;
    const totalVehicles = vehicles.length;
    const activeVehicles = vehicles.filter(v => v.status === 'running').length;
    const stoppedVehicles = vehicles.filter(v => v.status === 'stopped').length;
    const maintenanceVehicles = vehicles.filter(v => v.status === 'maintenance').length;
    const activeRate = totalVehicles > 0 ? Math.round((activeVehicles / totalVehicles) * 100) : 0;

    // 计算平均站点数
    const avgStations = routes.length > 0
      ? Math.round(routes.reduce((sum, r) => sum + r.stations.length, 0) / routes.length)
      : 0;

    // 2. 计算热门站点 (出现频率最高的站点)
    const stationCounts = {};
    routes.forEach(r => {
      r.stations.forEach(s => {
        stationCounts[s] = (stationCounts[s] || 0) + 1;
      });
    });

    const topStations = Object.entries(stationCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    // 渲染 DOM - 使用新的卡片结构
    this.renderStatCards({
      totalRoutes,
      totalVehicles,
      activeVehicles,
      stoppedVehicles,
      maintenanceVehicles,
      activeRate,
      avgStations
    });

    // 渲染图标（延迟确保 DOM 已更新）
    setTimeout(() => {
      const iconStatRoute = document.getElementById('icon-stat-route');
      const iconStatBus = document.getElementById('icon-stat-bus');
      const iconStatActive = document.getElementById('icon-stat-active');

      if (iconStatRoute) {
        iconStatRoute.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6 text-blue-600"><path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c-.317.159-.69.159 1.006 0l4.994 2.497c.317.159.69.159 1.006 0Z" /></svg>`;
      }
      if (iconStatBus) {
        iconStatBus.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6 text-amber-600"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>`;
      }
      if (iconStatActive) {
        iconStatActive.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-6 h-6 text-emerald-600"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></svg>`;
      }
    }, 100);

    const topStationsEl = document.getElementById('stat-top-stations');
    if (topStations.length > 0) {
      topStationsEl.innerHTML = topStations.map((item, index) => {
        const rankColors = [
          {
            bg: 'bg-gradient-to-br from-blue-50 to-blue-100',
            border: 'border-l-4 border-blue-500',
            text: 'text-blue-900',
            badge: 'bg-blue-500 text-white',
            badgeShadow: 'shadow-lg'
          },
          {
            bg: 'bg-gradient-to-br from-amber-50 to-amber-100',
            border: 'border-l-4 border-amber-500',
            text: 'text-amber-900',
            badge: 'bg-amber-500 text-white',
            badgeShadow: 'shadow-lg'
          },
          {
            bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
            border: 'border-l-4 border-emerald-500',
            text: 'text-emerald-900',
            badge: 'bg-emerald-500 text-white',
            badgeShadow: 'shadow-lg'
          }
        ];
        const colors = rankColors[index] || rankColors[2];

        return `
        <div class="flex justify-between items-center p-5 rounded-xl ${colors.border} ${colors.bg} ${colors.text} shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-t border-r border-b border-gray-200">
          <div class="flex items-center gap-4">
            <span class="w-10 h-10 flex items-center justify-center rounded-xl ${colors.badge} ${colors.badgeShadow} text-base font-bold">
              ${index + 1}
            </span>
            <div>
              <span class="font-bold text-xl block">${item[0]}</span>
              <span class="text-sm ${colors.text.replace('900', '600')} font-medium">热门站点</span>
            </div>
          </div>
          <div class="text-right">
            <span class="text-2xl font-bold ${colors.text} block">${item[1]}</span>
            <span class="text-xs ${colors.text.replace('900', '600')} font-medium">条线路</span>
          </div>
        </div>
      `;
      }).join('');
    } else {
      topStationsEl.innerHTML = `
        <div class="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <p class="text-gray-500 font-medium">暂无站点数据</p>
        </div>
      `;
    }

    this.renderCapacityGap(routes, vehicles);
  },

  parseTime(timeStr) {
    const parts = timeStr.split(':');
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
  },

  formatTime(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  },

  isRouteInPeak(route, peakStart, peakEnd) {
    const [startTimeStr, endTimeStr] = route.time.split('-');
    const routeStart = this.parseTime(startTimeStr);
    const routeEnd = this.parseTime(endTimeStr);
    return routeStart <= peakEnd && routeEnd >= peakStart;
  },

  calculateRequiredVehicles(route, peakStart, peakEnd) {
    const [startTimeStr, endTimeStr] = route.time.split('-');
    const routeStart = this.parseTime(startTimeStr);
    const routeEnd = this.parseTime(endTimeStr);
    const interval = route.interval || 10;

    const effectiveStart = Math.max(routeStart, peakStart);
    const effectiveEnd = Math.min(routeEnd, peakEnd);

    if (effectiveStart >= effectiveEnd) return 0;

    const peakDuration = effectiveEnd - effectiveStart;
    const oneWayTime = (route.stations.length - 1) * this.STATION_TIME;
    const roundTripTime = oneWayTime * 2;

    const theoreticalVehicles = Math.ceil(roundTripTime / interval);

    return Math.max(1, theoreticalVehicles);
  },

  renderCapacityGap(routes, vehicles) {
    const container = document.getElementById('stat-capacity-gap');
    if (!container) return;

    const runningVehiclesByRoute = {};
    vehicles.filter(v => v.status === 'running').forEach(v => {
      runningVehiclesByRoute[v.routeId] = (runningVehiclesByRoute[v.routeId] || 0) + 1;
    });

    const gapRoutes = [];

    routes.forEach(route => {
      const inMorningPeak = this.isRouteInPeak(route, this.PEAK_MORNING_START, this.PEAK_MORNING_END);
      const inEveningPeak = this.isRouteInPeak(route, this.PEAK_EVENING_START, this.PEAK_EVENING_END);

      if (!inMorningPeak && !inEveningPeak) return;

      const morningRequired = inMorningPeak ? this.calculateRequiredVehicles(route, this.PEAK_MORNING_START, this.PEAK_MORNING_END) : 0;
      const eveningRequired = inEveningPeak ? this.calculateRequiredVehicles(route, this.PEAK_EVENING_START, this.PEAK_EVENING_END) : 0;
      const maxRequired = Math.max(morningRequired, eveningRequired);

      const currentRunning = runningVehiclesByRoute[route.id] || 0;
      const gap = maxRequired - currentRunning;

      if (gap > 0) {
        gapRoutes.push({
          route,
          currentRunning,
          required: maxRequired,
          gap,
          morningRequired,
          eveningRequired,
          inMorningPeak,
          inEveningPeak
        });
      }
    });

    if (gapRoutes.length === 0) {
      container.innerHTML = `
        <div class="text-center py-8 bg-green-50 rounded-lg border-2 border-dashed border-green-300">
          <div class="text-3xl mb-2">✅</div>
          <p class="text-green-700 font-semibold">运力充足，高峰时段无缺口</p>
          <p class="text-xs text-green-600 mt-1">所有线路均能满足高峰时段运力需求</p>
        </div>
      `;
      return;
    }

    gapRoutes.sort((a, b) => b.gap - a.gap);

    const totalGap = gapRoutes.reduce((sum, item) => sum + item.gap, 0);

    container.innerHTML = `
      <div class="bg-red-100 border border-red-300 rounded-lg p-4 mb-4">
        <div class="flex items-center justify-between">
          <div>
            <span class="text-red-800 font-semibold">总计缺口</span>
            <span class="text-xs text-red-600 ml-2">${gapRoutes.length} 条线路存在运力缺口</span>
          </div>
          <div class="text-3xl font-bold text-red-600">${totalGap} 辆</div>
        </div>
      </div>
      ${gapRoutes.map(item => {
        const gapPercent = Math.round((item.gap / item.required) * 100);
        const severity = item.gap >= 3 ? '严重' : (item.gap >= 2 ? '较大' : '轻微');
        const severityColor = item.gap >= 3 ? 'text-red-600 bg-red-100' : (item.gap >= 2 ? 'text-orange-600 bg-orange-100' : 'text-yellow-600 bg-yellow-100');

        return `
          <div class="bg-white rounded-lg p-4 border border-red-200 shadow-sm hover:shadow-md transition-all">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-3">
                <span class="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1 rounded-lg font-bold text-sm shadow">${item.route.id}路</span>
                <span class="text-xs text-gray-600">${item.route.start} → ${item.route.end}</span>
              </div>
              <span class="text-xs font-bold px-2 py-1 rounded-full ${severityColor}">${severity}缺口</span>
            </div>
            <div class="grid grid-cols-3 gap-3 text-center mb-3">
              <div class="bg-gray-50 rounded-lg p-2">
                <div class="text-lg font-bold text-gray-800">${item.currentRunning}</div>
                <div class="text-xs text-gray-500">当前运行</div>
              </div>
              <div class="bg-red-50 rounded-lg p-2">
                <div class="text-lg font-bold text-red-600">${item.required}</div>
                <div class="text-xs text-red-500">高峰需求</div>
              </div>
              <div class="bg-orange-50 rounded-lg p-2">
                <div class="text-lg font-bold text-orange-600">${item.gap}</div>
                <div class="text-xs text-orange-500">缺口数量</div>
              </div>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div class="bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 h-2 rounded-full transition-all duration-500" style="width: ${Math.min(100, (item.currentRunning / item.required) * 100)}%"></div>
            </div>
            <div class="flex justify-between text-xs text-gray-500">
              <span>发车间隔: ${item.route.interval || 10} 分钟</span>
              <span>运力满足: ${Math.round((item.currentRunning / item.required) * 100)}%</span>
            </div>
          </div>
        `;
      }).join('')}
    `;
  },

  renderStatCards(data) {
    const { totalRoutes, totalVehicles, activeVehicles, stoppedVehicles, maintenanceVehicles, activeRate, avgStations } = data;

    // 卡片1：运营线路总数
    document.getElementById('stat-card-routes').innerHTML = `
      <div class="flex items-start justify-between mb-4">
        <div class="flex-1">
          <div class="text-sm font-semibold text-blue-600 mb-1 uppercase tracking-wide">运营线路总数</div>
          <div class="text-4xl font-bold text-blue-900 mb-2">${totalRoutes}</div>
          <div class="text-xs text-blue-600 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-3 h-3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
            实时数据
          </div>
        </div>
        <div class="p-3 bg-blue-100 rounded-xl" id="icon-stat-route"></div>
      </div>
      <div class="pt-4 border-t border-blue-200">
        <div class="flex items-center justify-between text-xs">
          <span class="text-blue-600">平均站点数</span>
          <span class="font-bold text-blue-900">${avgStations} 站</span>
        </div>
      </div>
    `;

    // 卡片2：车辆总数
    document.getElementById('stat-card-vehicles').innerHTML = `
      <div class="flex items-start justify-between mb-4">
        <div class="flex-1">
          <div class="text-sm font-semibold text-amber-600 mb-1 uppercase tracking-wide">车辆总数</div>
          <div class="text-4xl font-bold text-amber-900 mb-2">${totalVehicles}</div>
          <div class="text-xs text-amber-600 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-3 h-3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
            实时数据
          </div>
        </div>
        <div class="p-3 bg-amber-100 rounded-xl" id="icon-stat-bus"></div>
      </div>
      <div class="pt-4 border-t border-amber-200 space-y-2">
        <div class="flex items-center justify-between text-xs">
          <span class="text-amber-600">运行中</span>
          <span class="font-bold text-amber-900">${activeVehicles} 辆</span>
        </div>
        <div class="flex items-center justify-between text-xs">
          <span class="text-amber-600">已停运</span>
          <span class="font-bold text-amber-900">${stoppedVehicles} 辆</span>
        </div>
        <div class="flex items-center justify-between text-xs">
          <span class="text-amber-600">维修中</span>
          <span class="font-bold text-amber-900">${maintenanceVehicles} 辆</span>
        </div>
      </div>
    `;

    // 卡片3：今日活跃车辆
    document.getElementById('stat-card-active').innerHTML = `
      <div class="flex items-start justify-between mb-4">
        <div class="flex-1">
          <div class="text-sm font-semibold text-emerald-600 mb-1 uppercase tracking-wide">今日活跃车辆</div>
          <div class="text-4xl font-bold text-emerald-900 mb-2">${activeVehicles}</div>
          <div class="flex items-center gap-2 mb-2">
            <span class="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-full">${activeRate}%</span>
            <span class="text-xs text-emerald-600">活跃率</span>
          </div>
        </div>
        <div class="p-3 bg-emerald-100 rounded-xl" id="icon-stat-active"></div>
      </div>
      <div class="pt-4 border-t border-emerald-200">
        <div class="flex items-center justify-between text-xs mb-1">
          <span class="text-emerald-600">总车辆数</span>
          <span class="font-bold text-emerald-900">${totalVehicles} 辆</span>
        </div>
        <div class="w-full bg-emerald-200 rounded-full h-2 mt-2">
          <div class="bg-emerald-500 h-2 rounded-full transition-all duration-500" style="width: ${activeRate}%"></div>
        </div>
      </div>
    `;
  }
};
