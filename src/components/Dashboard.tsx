'use client';

import { VCFund } from '@/types/vc';

interface DashboardProps {
  funds: VCFund[];
}

const statusLabels = {
  prospect: '見込み',
  contacted: '連絡済み',
  'meeting-scheduled': 'ミーティング予定',
  'pitch-sent': 'ピッチ送付済み',
  'due-diligence': 'デューデリ中',
  'decision-pending': '決定待ち',
  rejected: '断られた',
  invested: '投資済み',
};

const statusColors = {
  prospect: 'bg-gray-100 text-gray-800',
  contacted: 'bg-blue-100 text-blue-800',
  'meeting-scheduled': 'bg-yellow-100 text-yellow-800',
  'pitch-sent': 'bg-purple-100 text-purple-800',
  'due-diligence': 'bg-orange-100 text-orange-800',
  'decision-pending': 'bg-indigo-100 text-indigo-800',
  rejected: 'bg-red-100 text-red-800',
  invested: 'bg-green-100 text-green-800',
};

export default function Dashboard({ funds }: DashboardProps) {
  const getStatusCounts = () => {
    const counts: Record<string, number> = {};
    Object.keys(statusLabels).forEach(status => {
      counts[status] = funds.filter(fund => fund.status === status).length;
    });
    return counts;
  };

  const getStageCounts = () => {
    const stages = {
      'pre-seed': 'プレシード',
      'seed': 'シード',
      'series-a': 'シリーズA',
      'series-b': 'シリーズB',
      'series-c+': 'シリーズC+',
    };
    
    const counts: Record<string, number> = {};
    Object.keys(stages).forEach(stage => {
      counts[stage] = funds.filter(fund => fund.focusStage === stage).length;
    });
    return { counts, labels: stages };
  };

  const getRecentActivity = () => {
    return funds
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 5);
  };

  const getInvestmentSummary = () => {
    const activeDeals = funds.filter(fund => 
      ['due-diligence', 'decision-pending'].includes(fund.status)
    ).length;

    const totalInvested = funds.filter(fund => fund.status === 'invested').length;
    const rejectedDeals = funds.filter(fund => fund.status === 'rejected').length;

    return { activeDeals, totalInvested, rejectedDeals };
  };

  const statusCounts = getStatusCounts();
  const { counts: stageCounts, labels: stageLabels } = getStageCounts();
  const recentActivity = getRecentActivity();
  const investmentSummary = getInvestmentSummary();

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
      <h2 className="text-xl font-semibold mb-6">ダッシュボード</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">
            {investmentSummary.activeDeals}
          </div>
          <div className="text-sm text-blue-800">進行中の案件</div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">
            {investmentSummary.totalInvested}
          </div>
          <div className="text-sm text-green-800">投資成功</div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-gray-600">
            {funds.length}
          </div>
          <div className="text-sm text-gray-800">総ファンド数</div>
        </div>

        <div className="bg-red-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-red-600">
            {investmentSummary.rejectedDeals}
          </div>
          <div className="text-sm text-red-800">断られた案件</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div>
          <h3 className="text-lg font-medium mb-4">ステータス別内訳</h3>
          <div className="space-y-2">
            {Object.entries(statusCounts).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${statusColors[status as keyof typeof statusColors].replace('text-', 'bg-').split(' ')[0]}`} />
                  <span className="text-sm">{statusLabels[status as keyof typeof statusLabels]}</span>
                </div>
                <span className="font-medium">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-4">投資ステージ別内訳</h3>
          <div className="space-y-2">
            {Object.entries(stageCounts).map(([stage, count]) => (
              <div key={stage} className="flex items-center justify-between">
                <span className="text-sm">{stageLabels[stage as keyof typeof stageLabels]}</span>
                <span className="font-medium">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {recentActivity.length > 0 && (
        <div>
          <h3 className="text-lg font-medium mb-4">最近の更新</h3>
          <div className="space-y-2">
            {recentActivity.map(fund => (
              <div key={fund.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium text-sm">{fund.name}</div>
                  <div className="text-xs text-gray-600">
                    {new Date(fund.updatedAt).toLocaleDateString('ja-JP')}に更新
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${statusColors[fund.status]}`}>
                  {statusLabels[fund.status]}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}