'use client';

import { useState } from 'react';
import { VCFund, FocusStage } from '@/types/vc';

interface FundFormProps {
  onSubmit: (fund: Omit<VCFund, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
  initialData?: Partial<VCFund>;
}

const focusStages: { value: FocusStage; label: string }[] = [
  { value: 'pre-seed', label: 'プレシード' },
  { value: 'seed', label: 'シード' },
  { value: 'series-a', label: 'シリーズA' },
  { value: 'series-b', label: 'シリーズB' },
  { value: 'series-c+', label: 'シリーズC+' },
];

const commonIndustries = [
  'SaaS', 'フィンテック', 'ヘルステック', 'エドテック', 'リテールテック',
  'AI・機械学習', 'IoT', 'ブロックチェーン', 'モビリティ', 'エネルギー',
  'エンターテイメント', 'その他'
];

export default function FundForm({ onSubmit, onCancel, initialData }: FundFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    focusStage: initialData?.focusStage || 'seed' as FocusStage,
    focusIndustry: initialData?.focusIndustry || [],
    investmentRange: {
      min: initialData?.investmentRange?.min || 0,
      max: initialData?.investmentRange?.max || 0,
    },
    website: initialData?.website || '',
    contactEmail: initialData?.contactEmail || '',
    status: initialData?.status || 'prospect' as const,
    notes: initialData?.notes || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleIndustryToggle = (industry: string) => {
    setFormData(prev => ({
      ...prev,
      focusIndustry: prev.focusIndustry.includes(industry)
        ? prev.focusIndustry.filter(i => i !== industry)
        : [...prev.focusIndustry, industry]
    }));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">
        {initialData ? 'ファンド情報を編集' : '新規ファンドを追加'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ファンド名 *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="例: ABC Ventures"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              投資ステージ
            </label>
            <select
              value={formData.focusStage}
              onChange={(e) => setFormData(prev => ({ ...prev, focusStage: e.target.value as FocusStage }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {focusStages.map(stage => (
                <option key={stage.value} value={stage.value}>
                  {stage.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              説明
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="ファンドの特徴や投資方針について"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              最小投資額 (万円)
            </label>
            <input
              type="number"
              value={formData.investmentRange.min}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                investmentRange: { ...prev.investmentRange, min: Number(e.target.value) }
              }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              最大投資額 (万円)
            </label>
            <input
              type="number"
              value={formData.investmentRange.max}
              onChange={(e) => setFormData(prev => ({
                ...prev,
                investmentRange: { ...prev.investmentRange, max: Number(e.target.value) }
              }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ウェブサイト
            </label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              連絡先メール
            </label>
            <input
              type="email"
              value={formData.contactEmail}
              onChange={(e) => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="contact@example.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            注力分野
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {commonIndustries.map(industry => (
              <label key={industry} className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.focusIndustry.includes(industry)}
                  onChange={() => handleIndustryToggle(industry)}
                  className="mr-2"
                />
                <span className="text-sm">{industry}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            メモ
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
            placeholder="その他メモや特記事項"
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            キャンセル
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            {initialData ? '更新' : '追加'}
          </button>
        </div>
      </form>
    </div>
  );
}