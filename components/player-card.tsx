interface PlayerCardProps {
  id: number
  name: string
  position: string
  overallRating: number
  pace?: number
  shooting?: number
  passing?: number
  dribbling?: number
  defense?: number
  physical?: number
  imageUrl?: string
}

const StatBar = ({ label, value }: { label: string; value: number }) => (
  <div className="mb-2">
    <div className="flex justify-between items-center mb-1">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-xs font-semibold text-accent">{value}</span>
    </div>
    <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
      <div
        className="bg-accent h-full rounded-full transition-all duration-300"
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
)

export function PlayerCard({
  name,
  position,
  overallRating,
  pace,
  shooting,
  passing,
  dribbling,
  defense,
  physical,
  imageUrl,
}: PlayerCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-colors group cursor-pointer">
      {/* Player Image */}
      <div className="relative w-full h-40 bg-muted overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-6xl">👤</div>
          </div>
        )}
        {/* Overall Rating Badge */}
        <div className="absolute top-2 right-2 bg-accent text-accent-foreground rounded-lg w-12 h-12 flex items-center justify-center font-bold text-lg shadow-lg">
          {overallRating}
        </div>
      </div>

      {/* Player Info */}
      <div className="p-4">
        <h3 className="font-semibold text-base mb-1 truncate">{name}</h3>
        <p className="text-xs text-muted-foreground uppercase mb-3 font-semibold">
          {position}
        </p>

        {/* Stats */}
        {(pace !== undefined ||
          shooting !== undefined ||
          passing !== undefined ||
          dribbling !== undefined ||
          defense !== undefined ||
          physical !== undefined) && (
          <div className="space-y-1">
            {pace !== undefined && <StatBar label="Pace" value={pace} />}
            {shooting !== undefined && <StatBar label="Shooting" value={shooting} />}
            {passing !== undefined && <StatBar label="Passing" value={passing} />}
            {dribbling !== undefined && <StatBar label="Dribbling" value={dribbling} />}
            {defense !== undefined && <StatBar label="Defense" value={defense} />}
            {physical !== undefined && <StatBar label="Physical" value={physical} />}
          </div>
        )}
      </div>
    </div>
  )
}
