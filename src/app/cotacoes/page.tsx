'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, FileText } from 'lucide-react';
import Link from 'next/link';

export default function CotacoesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Cotações
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Gerencie todas as suas cotações de passagens
          </p>
        </div>
        <Link href="/cotacoes/nova">
          <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Nova Cotação
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Lista de Cotações
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Nenhuma cotação encontrada
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
              Funcionalidade será implementada no Módulo 2
            </p>
            <Link href="/cotacoes/nova">
              <Button variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Criar primeira cotação
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
