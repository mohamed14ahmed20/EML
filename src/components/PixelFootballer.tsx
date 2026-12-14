interface PixelFootballerProps {
  mode?: 'dribble' | 'rest';
}

// 16x16 pixel grid frames facing left (dribbling right-to-left).
// '.' = transparent, 'B' = bone (--paper), 'G' = signal green (--accent)
const RUN_FRAMES: string[][] = [
  // Frame 0: front foot tapping toward the ball, back leg extended
  [
    '................',
    '........BBBB....',
    '.......BBBBBB...',
    '.......BBBBB....',
    '........BBB.....',
    '.......GGGGGG...',
    '......BGGGGGG...',
    '.....B.GGGGGG.B.',
    '.......GGGGGG...',
    '.......BBBBBB...',
    '......BB...BB...',
    '.....BB.....BB..',
    '.BG..BB......BB.',
    'GBBG.GG......GG.',
    'BGGB............',
    '.GB.............',
  ],
  // Frame 1: mid-stride, front boot planted on the hairline, body drops 1px
  [
    '................',
    '................',
    '........BBBB....',
    '.......BBBBBB...',
    '.......BBBBB....',
    '........BBB.....',
    '.......GGGGGG...',
    '......BGGGGGG.B.',
    '.......GGGGGG...',
    '.......BBBBBB...',
    '.......BBBBBB...',
    '.......BB..BB...',
    '.GB....BB.BB....',
    'BGGB...BB.GG....',
    'GBBG...BB.......',
    '.BG....GG.......',
  ],
  // Frame 2: push-off, back boot pushing off hairline, front knee lifted
  [
    '................',
    '........BBBB....',
    '.......BBBBBB...',
    '.......BBBBB....',
    '........BBB.....',
    '.......GGGGGG...',
    '.......GGGGGGB..',
    '.....B.GGGGGG.B.',
    '.......GGGGGG...',
    '.......BBBBBB...',
    '......BB..BB....',
    '.....BB....BB...',
    '.BG..GG.....BB..',
    'GBBG........BB..',
    'BGGB........BB..',
    '.GB.........GG..',
  ],
  // Frame 3: airborne recovery, body lifted 1px
  [
    '........BBBB....',
    '.......BBBBBB...',
    '.......BBBBB....',
    '........BBB.....',
    '.......GGGGGG...',
    '......BGGGGGG...',
    '.......GGGGGG.B.',
    '.......GGGGGG...',
    '.......BBBBBB...',
    '.......BBBBBB...',
    '.......BB..BB...',
    '......BB....BB..',
    '.GB...GG....BB..',
    'BGGB........GG..',
    'GBBG............',
    '.BG.............',
  ],
];

// Footer resting pose: standing upright beside the ball on the hairline
const REST_FRAME: string[] = [
  '................',
  '........BBBB....',
  '.......BBBBBB...',
  '.......BBBBB....',
  '........BBB.....',
  '.......GGGGGG...',
  '......BGGGGGG.B.',
  '......BGGGGGG.B.',
  '.......GGGGGG...',
  '.......BBBBBB...',
  '.......BB..BB...',
  '.......BB..BB...',
  '.BG....BB..BB...',
  'GBBG...BB..BB...',
  'BGGB...BB..BB...',
  '.GB....GG..GG...',
];

function PixelGrid({ frame, className = '' }: { frame: string[]; className?: string }) {
  return (
    <div
      className={`grid grid-cols-16 grid-rows-16 [--px:2.5px] md:[--px:3px] ${className}`}
      style={{
        gridTemplateColumns: 'repeat(16, var(--px))',
        gridTemplateRows: 'repeat(16, var(--px))',
        width: 'calc(16 * var(--px))',
        height: 'calc(16 * var(--px))',
      }}
    >
      {frame.map((row, rIdx) =>
        row.split('').map((cell, cIdx) => (
          <div
            key={`${rIdx}-${cIdx}`}
            style={{
              backgroundColor:
                cell === 'B'
                  ? 'var(--paper)'
                  : cell === 'G'
                    ? 'var(--accent)'
                    : 'transparent',
            }}
          />
        )),
      )}
    </div>
  );
}

export function PixelFootballer({ mode = 'dribble' }: PixelFootballerProps) {
  if (mode === 'rest') {
    return (
      <div className="relative w-full" aria-hidden="true">
        <div className="container-shell relative h-[52px]">
          <div
            className="absolute bottom-0 end-[20px] md:end-[40px]"
            style={{ direction: 'ltr' }}
          >
            <PixelGrid frame={REST_FRAME} />
          </div>
        </div>
        <div className="h-px w-full bg-[var(--line)]" />
      </div>
    );
  }

  return (
    <div className="pixel-track relative w-full overflow-hidden" aria-hidden="true">
      <div className="relative h-[48px] md:h-[56px] w-full">
        <div className="pixel-runner-mover">
          <div className="relative [--px:2.5px] md:[--px:3px]" style={{ width: 'calc(16 * var(--px))', height: 'calc(16 * var(--px))' }}>
            {RUN_FRAMES.map((frame, index) => (
              <PixelGrid
                key={index}
                frame={frame}
                className={`absolute inset-0 pixel-frame-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-[var(--line)]" />
    </div>
  );
}
