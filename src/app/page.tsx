'use client';

import { useState, useEffect } from 'react';
import { VCFund } from '@/types/vc';
import Dashboard from '@/components/Dashboard';
import FundList from '@/components/FundList';
import FundForm from '@/components/FundForm';
import { saveFundsToStorage, loadFundsFromStorage } from '@/utils/localStorage';
import { sampleFunds } from '@/data/sampleData';

export default function Home() {
  const [funds, setFunds] = useState<VCFund[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const savedFunds = loadFundsFromStorage();
    setFunds(savedFunds);
  }, []);

  const addFund = (fund: Omit<VCFund, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newFund: VCFund = {
      ...fund,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const updatedFunds = [...funds, newFund];
    setFunds(updatedFunds);
    saveFundsToStorage(updatedFunds);
    setShowForm(false);
  };

  const updateFund = (id: string, updates: Partial<VCFund>) => {
    const updatedFunds = funds.map(fund => 
      fund.id === id 
        ? { ...fund, ...updates, updatedAt: new Date() }
        : fund
    );
    setFunds(updatedFunds);
    saveFundsToStorage(updatedFunds);
  };

  const deleteFund = (id: string) => {
    const updatedFunds = funds.filter(fund => fund.id !== id);
    setFunds(updatedFunds);
    saveFundsToStorage(updatedFunds);
  };

  const loadSampleData = () => {
    setFunds(sampleFunds);
    saveFundsToStorage(sampleFunds);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            VC管理ツール
          </h1>
          <p className="text-gray-600">
            資金調達のためのベンチャーキャピタル管理システム
          </p>
        </header>

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              登録ファンド数: {funds.length}
            </span>
            {funds.length === 0 && (
              <button
                onClick={loadSampleData}
                className="text-sm text-blue-600 hover:text-blue-700 underline"
              >
                サンプルデータをロード
              </button>
            )}
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            新規ファンド追加
          </button>
        </div>

        {showForm && (
          <div className="mb-8">
            <FundForm
              onSubmit={addFund}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {funds.length > 0 && (
          <Dashboard funds={funds} />
        )}

        <FundList
          funds={funds}
          onUpdateFund={updateFund}
          onDeleteFund={deleteFund}
        />
      </div>
    </div>
  );
}
