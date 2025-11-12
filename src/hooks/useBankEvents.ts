'use client'

import { useState, useEffect, useCallback } from 'react'
import { usePublicClient } from 'wagmi'
import { formatEther, type Log } from 'viem'
import { BANK_CONTRACT_ADDRESS, BANK_ABI } from '@/config/bankContract'

export interface BankEvent {
  type: 'Deposit' | 'Withdraw'
  account: string
  amount: string
  blockNumber: bigint
  transactionHash: string
  timestamp?: number
}

interface ContractLog extends Log {
  args: {
    account: string
    amount: bigint
  }
}

export function useBankEvents(address: string | undefined, isConnected: boolean) {
  const publicClient = usePublicClient()
  const [events, setEvents] = useState<BankEvent[]>([])
  const [isLoadingEvents, setIsLoadingEvents] = useState(false)

  const loadEvents = useCallback(async () => {
    if (!isConnected || !publicClient || !address) return

    setIsLoadingEvents(true)
    try {
      const currentBlock = await publicClient.getBlockNumber()
      const fromBlock = currentBlock - BigInt(10000) // Derniers ~10000 blocs

      // Récupérer les événements Deposit
      const depositLogs = await publicClient.getContractEvents({
        address: BANK_CONTRACT_ADDRESS,
        abi: BANK_ABI,
        eventName: 'etherDeposited',
        fromBlock,
        toBlock: 'latest',
        args: {
          account: address as `0x${string}`
        }
      })

      // Récupérer les événements Withdraw
      const withdrawLogs = await publicClient.getContractEvents({
        address: BANK_CONTRACT_ADDRESS,
        abi: BANK_ABI,
        eventName: 'etherWithdrawed',
        fromBlock,
        toBlock: 'latest',
        args: {
          account: address as `0x${string}`
        }
      })

      // Combiner et formater les événements
      const allEvents: BankEvent[] = [
        ...depositLogs.map((log) => ({
          type: 'Deposit' as const,
          account: (log as ContractLog).args.account,
          amount: formatEther((log as ContractLog).args.amount),
          blockNumber: log.blockNumber,
          transactionHash: log.transactionHash,
        })),
        ...withdrawLogs.map((log) => ({
          type: 'Withdraw' as const,
          account: (log as ContractLog).args.account,
          amount: formatEther((log as ContractLog).args.amount),
          blockNumber: log.blockNumber,
          transactionHash: log.transactionHash,
        }))
      ]

      // Trier par numéro de bloc (plus récent en premier)
      allEvents.sort((a, b) => Number(b.blockNumber - a.blockNumber))

      // Récupérer les timestamps des blocs
      const eventsWithTimestamps = await Promise.all(
        allEvents.map(async (event) => {
          try {
            const block = await publicClient.getBlock({ blockNumber: event.blockNumber })
            return { ...event, timestamp: Number(block.timestamp) }
          } catch {
            return event
          }
        })
      )

      setEvents(eventsWithTimestamps)
    } catch (error) {
      console.error('Error loading events:', error)
    } finally {
      setIsLoadingEvents(false)
    }
  }, [isConnected, publicClient, address])

  useEffect(() => {
    loadEvents()
  }, [loadEvents])

  return { events, isLoadingEvents, refetchEvents: loadEvents }
}
