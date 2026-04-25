interface MatchCardProps {
  homeTeam: string
  awayTeam: string
  homeScore?: number
  awayScore?: number
  matchDate: Date
  competition: string
  status: 'scheduled' | 'live' | 'completed'
  imageUrl?: string
}

export function MatchCard({
  homeTeam,
  awayTeam,
  homeScore,
  awayScore,
  matchDate,
  competition,
  status,
  imageUrl,
}: MatchCardProps) {
  const isLive = status === 'live'
  const isCompleted = status === 'completed'

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-colors">
      {imageUrl && (
        <div className="w-full h-32 bg-muted overflow-hidden">
          <img
            src={imageUrl}
            alt={`${homeTeam} vs ${awayTeam}`}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-4">
        <div className="text-xs font-semibold text-muted-foreground mb-3 uppercase">
          {competition}
          {isLive && (
            <span className="ml-2 inline-block h-2 w-2 bg-red-500 rounded-full animate-pulse" />
          )}
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="text-center flex-1">
            <p className="text-sm font-medium truncate">{homeTeam}</p>
            {isCompleted && homeScore !== undefined && (
              <p className="text-2xl font-bold text-accent mt-1">{homeScore}</p>
            )}
          </div>

          <div className="px-3">
            {isLive && (
              <span className="text-xs font-bold text-accent animate-pulse">
                LIVE
              </span>
            )}
            {isCompleted && homeScore !== undefined && awayScore !== undefined && (
              <span className="text-xs text-muted-foreground">vs</span>
            )}
            {!isCompleted && !isLive && (
              <span className="text-xs text-muted-foreground">vs</span>
            )}
          </div>

          <div className="text-center flex-1">
            <p className="text-sm font-medium truncate">{awayTeam}</p>
            {isCompleted && awayScore !== undefined && (
              <p className="text-2xl font-bold text-accent mt-1">{awayScore}</p>
            )}
          </div>
        </div>

        <div className="text-xs text-muted-foreground text-center">
          {matchDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>
    </div>
  )
}
