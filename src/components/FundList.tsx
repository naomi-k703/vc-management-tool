'use client';

import { useState } from 'react';
import { VCFund } from '@/types/vc';
import FundCard from './FundCard';

interface FundListProps {
  funds: VCFund[];
  onUpdateFund: (id: string, updates: Partial<VCFund>) => void;
  onDeleteFund: (id: string) => void;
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

const stageLabels = {
  'pre-seed': 'プレシード',
  'seed': 'シード',
  'series-a': 'シリーズA',
  'series-b': 'シリーズB',
  'series-c+': 'シリーズC+',
};

export default function FundList({ funds, onUpdateFund, onDeleteFund }: FundListProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterStage, setFilterStage] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'createdAt' | 'updatedAt'>('updatedAt');

  const filteredAndSortedFunds = funds
    .filter(fund => {
      if (filterStatus !== 'all' && fund.status !== filterStatus) return false;
      if (filterStage !== 'all' && fund.focusStage !== filterStage) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return new Date(b[sortBy]).getTime() - new Date(a[sortBy]).getTime();
    });

  if (funds.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📊</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          まだファンドが登録されていません
        </h3>
        <p className="text-gray-600">
          「新規ファンド追加」ボタンから最初のVCファンドを登録しましょう
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-4 items-center">
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-gray-700">ステータス:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">すべて</option>
            {Object.entries(statusLabels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-gray-700">ステージ:</label>
          <select
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">すべて</option>
            {Object.entries(stageLabels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-gray-700">並び順:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'createdAt' | 'updatedAt')}
            className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="updatedAt">更新日順</option>
            <option value="createdAt">作成日順</option>
            <option value="name">名前順</option>
          </select>
        </div>

        <div className="text-sm text-gray-600 ml-auto">
          {filteredAndSortedFunds.length} / {funds.length} 件表示
        </div>
      </div>

      <div className="grid gap-4">
        {filteredAndSortedFunds.map(fund => (
          <FundCard
            key={fund.id}
            fund={fund}
            onUpdate={onUpdateFund}
            onDelete={onDeleteFund}
          />
        ))}
      </div>

      {filteredAndSortedFunds.length === 0 && funds.length > 0 && (
        <div className="text-center py-8">
          <div className="text-gray-400 text-4xl mb-2">🔍</div>
          <p className="text-gray-600">
            フィルター条件に一致するファンドが見つかりません
          </p>
        </div>
      )}
    </div>
  );
}