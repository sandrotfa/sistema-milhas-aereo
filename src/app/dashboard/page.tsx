'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  TrendingUp, 
  Users, 
  DollarSign,
  Plus,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { getCurrentUser, getUserProfile } from '@/lib/auth';
import { supabase } from '@/lib/supabase';

export default function DashboardPage() {
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState({
    totalQuotations: 0,
    pendingQuotations: 0,
    totalProfit: 0,
    monthProfit: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const user = await getCurrentUser();
      if (!user) return;

      const userProfile = await getUserProfile(user.id);
      setProfile(userProfile);

      // Carregar estatísticas
      const isAdmin = userProfile.role === 'admin';
      
      // Total de cotações
      let quotationsQuery = supabase
        .from('quotations')
        .select('*', { count: 'exact' });
      
      if (!isAdmin) {
        quotationsQuery = quotationsQuery.eq('consultor_id', user.id);
      }

      const { count: totalQuotations } = await quotationsQuery;

      // Cotações pendentes
      let pendingQuery = supabase
        .from('quotations')
        .select('*', { count: 'exact' })
        .eq('status', 'pending');
      
      if (!isAdmin) {
        pendingQuery = pendingQuery.eq('consultor_id', user.id);
      }

      const { count: pendingQuotations } = await pendingQuery;

      // Lucro total
      let profitQuery = supabase
        .from('quotations')
        .select('profit');
      
      if (!isAdmin) {
        profitQuery = profitQuery.eq('consultor_id', user.id);
      }

      const { data: profitData } = await profitQuery;
      const totalProfit = profitData?.reduce((sum, q) => sum + Number(q.profit), 0) || 0;

      // Lucro do mês
      const firstDayOfMonth = new Date();
      firstDayOfMonth.setDate(1);
      firstDayOfMonth.setHours(0, 0, 0, 0);

      let monthQuery = supabase
        .from('quotations')
        .select('profit')
        .gte('created_at', firstDayOfMonth.toISOString());
      
      if (!isAdmin) {
        monthQuery = monthQuery.eq('consultor_id', user.id);
      }

      const { data: monthData } = await monthQuery;
      const monthProfit = monthData?.reduce((sum, q) => sum + Number(q.profit), 0) || 0;

      setStats({
        totalQuotations: totalQuotations || 0,
        pendingQuotations: pendingQuotations || 0,
        totalProfit,
        monthProfit,
      });
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Bem-vindo de volta, {profile?.full_name}!
          </p>
        </div>
        <Link href="/cotacoes/nova">
          <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Nova Cotação
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Total de Cotações
            </CardTitle>
            <FileText className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {stats.totalQuotations}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Pendentes
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {stats.pendingQuotations}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Lucro Total
            </CardTitle>
            <DollarSign className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              R$ {stats.totalProfit.toFixed(2)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-cyan-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Lucro do Mês
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-cyan-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              R$ {stats.monthProfit.toFixed(2)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Cotações Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Visualize e gerencie suas cotações mais recentes
            </p>
            <Link href="/cotacoes">
              <Button variant="outline" className="w-full group">
                Ver Cotações
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {profile?.role === 'admin' && (
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-600" />
                Gerenciar Usuários
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Adicione e gerencie consultores do sistema
              </p>
              <Link href="/usuarios">
                <Button variant="outline" className="w-full group">
                  Ver Usuários
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
