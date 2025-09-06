'use client';

import { useState } from 'react';
import { VCFund, FundStatus } from '@/types/vc';

interface FundCardProps {
  fund: VCFund;
  onUpdate: (id: string, updates: Partial<VCFund>) => void;
  onDelete: (id: string) => void;
}

const statusLabels: Record<FundStatus, string> = {
  prospect: '見込み',
  contacted: '連絡済み',
  'meeting-scheduled': 'ミーティング予定',
  'pitch-sent': 'ピッチ送付済み',
  'due-diligence': 'デューデリ中',
  'decision-pending': '決定待ち',
  rejected: '断られた',
  invested: '投資済み',
};

const statusColors: Record<FundStatus, string> = {
  prospect: 'bg-gray-100 text-gray-800',
  contacted: 'bg-blue-100 text-blue-800',
  'meeting-scheduled': 'bg-yellow-100 text-yellow-800',
  'pitch-sent': 'bg-purple-100 text-purple-800',
  'due-diligence': 'bg-orange-100 text-orange-800',
  'decision-pending': 'bg-indigo-100 text-indigo-800',
  rejected: 'bg-red-100 text-red-800',
  invested: 'bg-green-100 text-green-800',
};

const stageLabels = {
  'pre-seed': 'プレシード',
  'seed': 'シード',
  'series-a': 'シリーズA',
  'series-b': 'シリーズB',
  'series-c+': 'シリーズC+',
};

export default function FundCard({ fund, onUpdate, onDelete }: FundCardProps) {
  const [showDetails, setShowDetails] = useState(false);

  const handleStatusChange = (newStatus: FundStatus) => {
    onUpdate(fund.id, { status: newStatus });
  };

  const formatCurrency = (amount: number) => {
    if (amount === 0) return '未設定';
    return `${amount.toLocaleString()}万円`;
  };

  const formatDate = (date: Date | string | undefined) => {
    if (!date) return '未設定';
    return new Date(date).toLocaleDateString('ja-JP');
  };

  const getProgressPercentage = () => {
    const statusOrder: FundStatus[] = [
      'prospect', 'contacted', 'meeting-scheduled', 'pitch-sent', 
      'due-diligence', 'decision-pending', 'invested'
    ];
    const currentIndex = statusOrder.indexOf(fund.status);
    if (fund.status === 'rejected') return 100;
    return ((currentIndex + 1) / (statusOrder.length - 1)) * 100;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {fund.name}
            </h3>
            <div className="flex flex-wrap gap-2 mb-2">
              <span className={`px-2 py-1 text-xs rounded-full ${statusColors[fund.status]}`}>
                {statusLabels[fund.status]}
              </span>
              <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
                {stageLabels[fund.focusStage]}
              </span>
            </div>
            {fund.description && (
              <p className="text-sm text-gray-600 mb-3">{fund.description}</p>
            )}
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
              title="詳細を表示"
            >
              {showDetails ? '▲' : '▼'}
            </button>
            <button
              onClick={() => handleStatusChange(
                fund.status === 'invested' ? 'prospect' : 
                fund.status === 'rejected' ? 'prospect' : 
                ['prospect', 'contacted', 'meeting-scheduled', 'pitch-sent', 'due-diligence', 'decision-pending', 'invested'][
                  (['prospect', 'contacted', 'meeting-scheduled', 'pitch-sent', 'due-diligence', 'decision-pending', 'invested'].indexOf(fund.status) + 1) % 7
                ] as FundStatus
              )}
              className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              title="ステータスを進める"
            >
              進行
            </button>
            <button
              onClick={() => onDelete(fund.id)}
              className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
              title="削除"
            >
              🗑️
            </button>
          </div>
        </div>

        {fund.status !== 'rejected' && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
              <span>進捗</span>
              <span>{Math.round(getProgressPercentage())}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgressPercentage()}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <div>
            <span className="font-medium">投資額:</span> 
            {formatCurrency(fund.investmentRange.min)} - {formatCurrency(fund.investmentRange.max)}
          </div>
          {fund.focusIndustry.length > 0 && (
            <div>
              <span className="font-medium">分野:</span> 
              {fund.focusIndustry.slice(0, 2).join(', ')}
              {fund.focusIndustry.length > 2 && ` 他${fund.focusIndustry.length - 2}件`}
            </div>
          )}
        </div>

        {showDetails && (
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {fund.website && (
                <div>
                  <span className="font-medium text-gray-700">ウェブサイト:</span>
                  <br />
                  <a
                    href={fund.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {fund.website}
                  </a>
                </div>
              )}
              {fund.contactEmail && (
                <div>
                  <span className="font-medium text-gray-700">連絡先:</span>
                  <br />
                  <a
                    href={`mailto:${fund.contactEmail}`}
                    className="text-blue-600 hover:underline"
                  >
                    {fund.contactEmail}
                  </a>
                </div>
              )}
              <div>
                <span className="font-medium text-gray-700">作成日:</span>
                <br />
                {formatDate(fund.createdAt)}
              </div>
              <div>
                <span className="font-medium text-gray-700">更新日:</span>
                <br />
                {formatDate(fund.updatedAt)}
              </div>
            </div>

            {fund.focusIndustry.length > 0 && (
              <div>
                <span className="font-medium text-gray-700">注力分野:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {fund.focusIndustry.map(industry => (
                    <span
                      key={industry}
                      className="px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {fund.notes && (
              <div>
                <span className="font-medium text-gray-700">メモ:</span>
                <p className="mt-1 text-sm text-gray-600 whitespace-pre-wrap">
                  {fund.notes}
                </p>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <select
                value={fund.status}
                onChange={(e) => handleStatusChange(e.target.value as FundStatus)}
                className="px-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}