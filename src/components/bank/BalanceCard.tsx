'use client'

import { formatEther } from 'viem'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Wallet } from 'lucide-react'

interface BalanceCardProps {
  balance?: bigint
}

export function BalanceCard({ balance }: BalanceCardProps) {
  return (
    <Card className="glass card-hover animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Wallet className="h-5 w-5 text-primary" />
          </div>
          Votre Solde
        </CardTitle>
        <CardDescription>Montant disponible sur le smart contract</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
          {balance !== undefined ? formatEther(balance) : '0'} ETH
        </div>
      </CardContent>
    </Card>
  )
}
