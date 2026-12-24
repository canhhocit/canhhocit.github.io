import React from 'react'
import type { FolioBook } from '../data/folioBooks'

interface BookCoverArtProps {
  book: FolioBook
  compact?: boolean
}

export const BookCoverArt: React.FC<BookCoverArtProps> = ({ book, compact = false }) => {
  const { coverBg, coverInk, accentBg, title, author, categoryLabel, year, coverStyle, index } = book
  const volNum = String(index + 1).padStart(2, '0')

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden select-none"
      style={{
        backgroundColor: coverBg,
        color: coverInk,
        padding: compact ? '10%' : '11%',
      }}
    >
      {/* Geometric Editorial Artwork Layer */}
      {coverStyle === 'type' && (
        <>
          <div
            aria-hidden="true"
            className="absolute -right-[18%] -bottom-[12%] w-[78%] aspect-square rounded-full border-[14px] opacity-20"
            style={{ borderColor: accentBg }}
          />
          <div
            aria-hidden="true"
            className="absolute left-[11%] top-[44%] w-[46%] h-[3px]"
            style={{ backgroundColor: accentBg }}
          />
        </>
      )}

      {coverStyle === 'arch' && (
        <div
          aria-hidden="true"
          className="absolute inset-x-[18%] bottom-0 h-[52%] rounded-t-full opacity-20 border-t-[10px] border-x-[10px]"
          style={{ borderColor: coverInk }}
        />
      )}

      {coverStyle === 'loud' && (
        <>
          <div
            aria-hidden="true"
            className="absolute -right-[12%] top-[24%] w-[62%] h-[34%] -rotate-12 opacity-90"
            style={{ backgroundColor: '#141414' }}
          />
          <div
            aria-hidden="true"
            className="absolute left-[10%] bottom-[16%] w-[36%] aspect-square rounded-full opacity-25"
            style={{ backgroundColor: accentBg }}
          />
        </>
      )}

      {coverStyle === 'motion' && (
        <div aria-hidden="true" className="absolute inset-x-[10%] top-[42%] space-y-[6%]">
          <div className="h-[6px] w-[92%] rounded-full" style={{ backgroundColor: accentBg }} />
          <div className="h-[6px] w-[68%] rounded-full opacity-60" style={{ backgroundColor: accentBg }} />
          <div className="h-[6px] w-[42%] rounded-full opacity-35" style={{ backgroundColor: accentBg }} />
        </div>
      )}

      {coverStyle === 'grid' && (
        <div
          aria-hidden="true"
          className="absolute inset-[11%] grid grid-cols-3 grid-rows-4 gap-[6%] opacity-25 pointer-events-none"
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="rounded-[2px]"
              style={{ backgroundColor: i === 4 || i === 7 ? accentBg : coverInk }}
            />
          ))}
        </div>
      )}

      {coverStyle === 'wave' && (
        <>
          <div
            aria-hidden="true"
            className="absolute -left-[20%] bottom-[12%] w-[140%] h-[28%] rounded-[50%] opacity-25 -rotate-6"
            style={{ backgroundColor: '#141414' }}
          />
          <div
            aria-hidden="true"
            className="absolute -right-[18%] top-[18%] w-[52%] aspect-square rounded-full opacity-45"
            style={{ backgroundColor: '#f7d23e' }}
          />
        </>
      )}

      {coverStyle === 'editorial' && (
        <>
          <div
            aria-hidden="true"
            className="absolute left-[11%] top-[28%] right-[11%] h-[2px] opacity-25"
            style={{ backgroundColor: coverInk }}
          />
          <div
            aria-hidden="true"
            className="absolute right-[11%] bottom-[22%] w-[34%] aspect-square rounded-full"
            style={{ backgroundColor: accentBg }}
          />
        </>
      )}

      {coverStyle === 'ring' && (
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[58%] aspect-square rounded-full border-[12px]"
          style={{ borderColor: accentBg }}
        />
      )}

      {coverStyle === 'mono' && (
        <div aria-hidden="true" className="absolute right-[11%] top-[36%] flex gap-[4px] h-[34%]">
          <div className="w-[8px] h-full bg-black/80" />
          <div className="w-[8px] h-[72%] self-end bg-black/50" />
          <div className="w-[8px] h-[48%] self-end bg-black/30" />
        </div>
      )}

      {coverStyle === 'signal' && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[36%]"
            style={{ backgroundColor: '#141414' }}
          />
          <div
            aria-hidden="true"
            className="absolute right-[12%] top-[14%] w-[24%] aspect-square rounded-full bg-black/85"
          />
        </>
      )}

      {coverStyle === 'bars' && (
        <div aria-hidden="true" className="absolute inset-x-[11%] bottom-[12%] space-y-[6%]">
          <div className="h-[10px] w-full bg-black/85" />
          <div className="h-[10px] w-[72%]" style={{ backgroundColor: accentBg }} />
          <div className="h-[10px] w-[46%] bg-black/45" />
        </div>
      )}

      {coverStyle === 'orb' && (
        <>
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[62%] aspect-square rounded-full"
            style={{ backgroundColor: accentBg }}
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[26%] aspect-square rounded-full bg-black/85"
          />
        </>
      )}

      {/* Top Meta Row */}
      {!compact && (
        <div className="relative z-10 flex items-center justify-between gap-1 text-[0.52em] font-mono font-semibold uppercase tracking-[0.12em] opacity-85">
          <span>{volNum}</span>
          <span className="text-right leading-none">{categoryLabel}</span>
        </div>
      )}

      {/* Title Block */}
      <div className="relative z-10 my-auto min-w-0">
        {!compact && (
          <h3
            className="font-display font-bold leading-[0.95] tracking-[-0.04em]"
            style={{
              fontSize:
                title.includes(' ')
                  ? title.length > 10
                    ? '0.95em'
                    : '1.12em'
                  : title.length >= 9
                    ? '0.82em'
                    : title.length >= 7
                      ? '0.98em'
                      : '1.22em',
              whiteSpace: title.includes(' ') ? 'normal' : 'nowrap',
              color: coverStyle === 'signal' ? '#141414' : coverInk,
            }}
          >
            {title}
          </h3>
        )}
      </div>

      {/* Bottom Author / Year Row */}
      {!compact && (
        <div
          className="relative z-10 flex items-end justify-between gap-1.5 text-[0.46em] font-mono uppercase tracking-[0.06em] leading-tight"
          style={{
            color: coverStyle === 'signal' ? '#f5e72d' : coverInk,
            opacity: coverStyle === 'signal' ? 0.95 : 0.82,
          }}
        >
          <span className="min-w-0 break-words">{author}</span>
          <span className="shrink-0">{year}</span>
        </div>
      )}
    </div>
  )
}
