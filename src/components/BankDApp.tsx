'use client'

import { useEffect } from 'react'
import { useAccount, useReadContract, useWatchContractEvent } from 'wagmi'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { BANK_CONTRACT_ADDRESS, BANK_ABI } from '@/config/bankContract'
import { Wallet, AlertCircle } from 'lucide-react'
import { useBankEvents } from '@/hooks/useBankEvents'
import { useBankDeposit, useBankWithdraw } from '@/hooks/useBankTransactions'
import { BalanceCard } from './bank/BalanceCard'
import { DepositCard } from './bank/DepositCard'
import { WithdrawCard } from './bank/WithdrawCard'
import { EventsHistory } from './bank/EventsHistory'
import type { Log } from 'viem'

interface ContractLog extends Log {
  args: {
    account: string
    amount: bigint
  }
}

export function BankDApp() {
  const { address, isConnected } = useAccount()

  // Lire le solde de l'utilisateur
  const { data: balance, refetch: refetchBalance } = useReadContract({
    address: BANK_CONTRACT_ADDRESS,
    abi: BANK_ABI,
    functionName: 'getBalanceOfUser',
    account: address,
    query: {
      enabled: isConnected,
    }
  })

  // Hooks personnalisés pour les transactions
  const deposit = useBankDeposit()
  const withdraw = useBankWithdraw()

  // Hook personnalisé pour les événements
  const { events, isLoadingEvents, refetchEvents } = useBankEvents(address, isConnected)

  // Écouter les événements Deposit en temps réel
  useWatchContractEvent({
    address: BANK_CONTRACT_ADDRESS,
    abi: BANK_ABI,
    eventName: 'etherDeposited',
    onLogs(logs) {
      logs.forEach((log) => {
        if ((log as ContractLog).args.account === address) {
          refetchBalance()
          refetchEvents()
        }
      })
    },
  })

  // Écouter les événements Withdraw en temps réel
  useWatchContractEvent({
    address: BANK_CONTRACT_ADDRESS,
    abi: BANK_ABI,
    eventName: 'etherWithdrawed',
    onLogs(logs) {
      logs.forEach((log) => {
        if ((log as ContractLog).args.account === address) {
          refetchBalance()
          refetchEvents()
        }
      })
    },
  })

  // Rafraîchir après succès des transactions
  useEffect(() => {
    if (deposit.isSuccess) {
      refetchBalance()
      refetchEvents()
    }
  }, [deposit.isSuccess, refetchBalance, refetchEvents])

  useEffect(() => {
    if (withdraw.isSuccess) {
      refetchBalance()
      refetchEvents()
    }
  }, [withdraw.isSuccess, refetchBalance, refetchEvents])

  if (!isConnected) {
    return (
      <Card className="w-full max-w-2xl mx-auto glass card-hover animate-fade-in">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Wallet className="h-8 w-8 text-primary" />
            </div>
            Bank DApp
          </CardTitle>
          <CardDescription className="text-base mt-2">
            Connectez votre wallet pour commencer
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Alert className="border-primary/20 bg-primary/5">
            <AlertCircle className="h-5 w-5 text-primary" />
            <AlertDescription className="text-base">
              Veuillez connecter votre wallet en utilisant le bouton &quot;Connect Wallet&quot; ci-dessus pour accéder à vos fonctionnalités bancaires.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Carte de solde */}
      <BalanceCard balance={balance} />

      {/* Carte des actions */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Dépôt */}
        <DepositCard
          onDeposit={deposit.deposit}
          isPending={deposit.isPending}
          isConfirming={deposit.isConfirming}
          isSuccess={deposit.isSuccess}
          error={deposit.error}
        />

        {/* Retrait */}
        <WithdrawCard
          onWithdraw={withdraw.withdraw}
          isPending={withdraw.isPending}
          isConfirming={withdraw.isConfirming}
          isSuccess={withdraw.isSuccess}
          error={withdraw.error}
        />
      </div>

      {/* Historique des transactions */}
      <EventsHistory events={events} isLoading={isLoadingEvents} />
    </div>
  )
}
