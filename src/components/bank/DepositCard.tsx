'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowDownToLine, CheckCircle2, AlertCircle } from 'lucide-react'

interface DepositCardProps {
  onDeposit: (amount: string) => void
  isPending: boolean
  isConfirming: boolean
  isSuccess: boolean
  error: Error | null
}

export function DepositCard({
  onDeposit,
  isPending,
  isConfirming,
  isSuccess,
  error
}: DepositCardProps) {
  const [amount, setAmount] = useState('')

  useEffect(() => {
    if (isSuccess) {
      setAmount('')
    }
  }, [isSuccess])

  const handleSubmit = () => {
    onDeposit(amount)
  }

  return (
    <Card className="glass card-hover animate-slide-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="p-2 bg-green-500/10 rounded-lg">
            <ArrowDownToLine className="h-5 w-5 text-green-600 dark:text-green-400" />
          </div>
          Déposer
        </CardTitle>
        <CardDescription>Envoyer des ETH sur le contrat</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="deposit" className="text-sm font-medium">
            Montant (ETH)
          </label>
          <Input
            id="deposit"
            type="number"
            placeholder="0.0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={isPending || isConfirming}
            step="0.001"
            min="0"
          />
        </div>
        <Button
          onClick={handleSubmit}
          disabled={!amount || isPending || isConfirming}
          className="w-full bg-green-600 hover:bg-green-700"
        >
          {isPending && 'Confirmation dans le wallet...'}
          {isConfirming && 'Transaction en cours...'}
          {!isPending && !isConfirming && 'Déposer'}
        </Button>
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {(error as Error & { shortMessage?: string }).shortMessage || error.message}
            </AlertDescription>
          </Alert>
        )}
        {isSuccess && (
          <Alert className="border-green-500 text-green-600">
            <CheckCircle2 className="h-4 w-4" />
            <AlertDescription>Dépôt effectué avec succès!</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  )
}
