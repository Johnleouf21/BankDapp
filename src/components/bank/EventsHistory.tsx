'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Clock, ArrowDownToLine, ArrowUpFromLine, ExternalLink, Hash, Blocks } from 'lucide-react'
import type { BankEvent } from '@/hooks/useBankEvents'

interface EventsHistoryProps {
  events: BankEvent[]
  isLoading: boolean
}

export function EventsHistory({ events, isLoading }: EventsHistoryProps) {
  const formatDate = (timestamp?: number) => {
    if (!timestamp) return 'Unknown'
    return new Date(timestamp * 1000).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Card className="glass card-hover animate-scale-in">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="p-2 bg-purple-500/10 rounded-lg">
            <Clock className="h-5 w-5 text-purple-600 dark:text-purple-400" />
          </div>
          Historique des Transactions
        </CardTitle>
        <CardDescription>
          Vos dernières transactions avec le contrat
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">
            Chargement des événements...
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            Aucune transaction pour le moment
          </div>
        ) : (
          <Accordion type="single" collapsible className="space-y-3">
            {events.map((event, index) => (
              <AccordionItem
                key={`${event.transactionHash}-${index}`}
                value={`item-${index}`}
                className="border rounded-xl overflow-hidden glass card-hover"
              >
                <AccordionTrigger className="hover:no-underline px-6 py-4">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${event.type === 'Deposit' ? 'bg-green-500/10' : 'bg-blue-500/10'}`}>
                        {event.type === 'Deposit' ? (
                          <ArrowDownToLine className="h-6 w-6 text-green-600 dark:text-green-400" />
                        ) : (
                          <ArrowUpFromLine className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        )}
                      </div>
                      <div className="text-left space-y-1">
                        <div className="font-semibold text-base">
                          {event.type === 'Deposit' ? 'Dépôt' : 'Retrait'}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(event.timestamp)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xl font-bold ${event.type === 'Deposit' ? 'text-green-600 dark:text-green-400' : 'text-blue-600 dark:text-blue-400'}`}>
                        {event.type === 'Deposit' ? '+' : '-'}{event.amount} ETH
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4 pt-4">
                    {/* Transaction Hash */}
                    <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl">
                      <Hash className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Transaction Hash</div>
                        <div className="text-sm font-mono break-all mb-3">{event.transactionHash}</div>
                        <a
                          href={`https://sepolia.etherscan.io/tx/${event.transactionHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline font-medium"
                        >
                          Voir sur Etherscan
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    {/* Block Number */}
                    <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl">
                      <Blocks className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Bloc</div>
                        <div className="text-sm font-mono mb-3">#{event.blockNumber.toString()}</div>
                        <a
                          href={`https://sepolia.etherscan.io/block/${event.blockNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline font-medium"
                        >
                          Voir le bloc
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    {/* Amount Details */}
                    <div className="p-4 bg-muted/50 rounded-xl">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Montant</div>
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                        {event.type === 'Deposit' ? '+' : '-'}{event.amount} ETH
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </CardContent>
    </Card>
  )
}
