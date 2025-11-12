'use client'

import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther } from 'viem'
import { BANK_CONTRACT_ADDRESS, BANK_ABI } from '@/config/bankContract'

export function useBankDeposit() {
  const {
    data: hash,
    isPending,
    writeContract: deposit,
    error
  } = useWriteContract()

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const handleDeposit = (amount: string) => {
    if (!amount || parseFloat(amount) <= 0) return

    deposit({
      address: BANK_CONTRACT_ADDRESS,
      abi: BANK_ABI,
      functionName: 'deposit',
      value: parseEther(amount),
    })
  }

  return {
    deposit: handleDeposit,
    isPending,
    isConfirming,
    isSuccess,
    error,
    hash
  }
}

export function useBankWithdraw() {
  const {
    data: hash,
    isPending,
    writeContract: withdraw,
    error
  } = useWriteContract()

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const handleWithdraw = (amount: string) => {
    if (!amount || parseFloat(amount) <= 0) return

    withdraw({
      address: BANK_CONTRACT_ADDRESS,
      abi: BANK_ABI,
      functionName: 'withdraw',
      args: [parseEther(amount)],
    })
  }

  return {
    withdraw: handleWithdraw,
    isPending,
    isConfirming,
    isSuccess,
    error,
    hash
  }
}
