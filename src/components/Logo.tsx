import { useId } from 'react'

/* The BUHKEL mark: flame plate, buckle window with its prong, and a four-point star.
   Traced from João's master artwork. One evenodd path, so the window and star are
   true cut-outs and show whatever sits behind the mark. */

export const BRAND_BLUE = '#0013ED'

const VIEWBOX = '6 6 852 390'
const MARK =
  'M137.8 393.5 C137.6 393.3 140.1 392.5 143.4 391.8 C224.5 373.3 252.7 342.6 201 329 C150.5 315.6 76.2 ' +
  '319.9 12.4 339.8 C7.3 341.4 23.3 330.1 38.2 321.5 C68.2 304.4 104.5 289.9 153.2 275.8 C188.4 265.5 ' +
  '205.5 257.6 216.5 246.5 C243 219.8 211.1 189.2 149.5 182.3 C124.9 179.5 103.1 180.4 68.8 185.5 C57.9 ' +
  '187.1 57.9 187 66.7 181.6 C84.1 170.9 102.8 163.4 131.1 155.7 C156.7 148.8 163.5 144.8 163.5 136.5 ' +
  'C163.4 116.7 89.4 101.2 15.3 105.3 C7.2 105.8 7.5 105.4 20.8 98.7 C57.1 80.5 108 72 161.5 75 C175.6 ' +
  '75.8 183.1 76.7 207.2 80.1 C248.9 86 274.2 77.8 268.7 60.2 C264.9 47.8 234.7 36.7 196.5 33.5 C193.1 ' +
  '33.3 187.2 32.8 183.5 32.4 C179.5 32.1 165.5 31.8 149 31.8 C132.5 31.8 121.1 31.6 121 31.3 C120.4 ' +
  '30.2 138.7 23.9 152.2 20.6 C199.3 8.8 258.3 6.8 324.9 14.5 C329.7 15 334.8 15.6 336.2 15.8 C337.6 ' +
  '15.9 340.1 16.3 341.8 16.5 C343.4 16.8 348.2 17.4 352.5 18 C363.7 19.5 380 21.9 388.2 23.3 C390.7 ' +
  '23.7 396.7 24.6 401.5 25.2 C406.3 25.9 414.1 27.1 418.8 27.7 C451 32.4 471.5 34.5 500.5 36.2 C528.3 ' +
  '37.9 545.3 38.1 642.2 37.9 C751.2 37.7 741.9 37.4 759 42.1 C807.1 55.1 844.1 95.3 852.5 143.4 C854.2 ' +
  '153.2 854.4 158.8 854.8 201.2 C855.6 280.6 855.5 283.5 851.9 298 C839.1 350.1 795.9 387.7 742.4 ' +
  '393.5 C736.2 394.1 138.2 394.2 137.8 393.5 Z M731.2 344.5 C733.2 333.5 738.3 307.6 740 299.9 C741 ' +
  '295.6 741.9 291.7 743.8 283.5 C754.2 239.9 768.3 228 827 213 C829.3 212.5 835.8 211 841.3 209.9 ' +
  'C852.8 207.4 853.2 207.2 846 205.7 C823.2 200.9 795.6 192.3 781.8 185.6 C753.1 171.5 748.3 161.6 ' +
  '727.2 72.3 C725.5 65.4 724.9 64.7 724.1 69.1 C723.7 70.8 723.1 73.7 722.7 75.5 C722.3 77.3 721.2 ' +
  '82.5 720.2 87.2 C712 126.4 705.6 149.3 699.7 160.5 C688.6 181.8 664 191.6 587.8 205.1 C579.5 206.5 ' +
  '570.6 208 569.9 208 C568.2 208 570 209 571.7 209 C574.4 209 594.1 210.8 599.5 211.5 C640.9 217.2 ' +
  '671.1 226.3 687.1 238.1 C697.3 245.6 703.9 257 710.2 277.8 C714.8 292.8 725.3 337.5 727.5 351.3 ' +
  'C728.6 357.9 729 357.2 731.2 344.5 Z M636.5 323.9 C670.4 314.6 679.3 271.7 651.8 250.3 C638.2 239.6 ' +
  '617.2 234.5 575 231.5 C565.5 230.8 532 230.8 521.8 231.5 C508.6 232.3 500 233 495 233.5 C492.4 233.8 ' +
  '486.8 234.3 482.5 234.8 C476 235.4 466 236.7 449.8 239 C445.3 239.6 430.9 242 426.2 242.8 C424.1 ' +
  '243.2 419.2 244.1 415.5 244.8 C404.5 246.8 367.3 254.4 359.5 256.3 C334.6 262.1 320.2 265.7 319.6 ' +
  '266.2 C318.2 267.3 319.1 289.9 320.7 295.2 C325.6 311.3 337.9 322.1 354.5 324.8 C363.5 326.2 631.1 ' +
  '325.4 636.5 323.9 Z M328.8 257.7 C338.7 253.5 357.3 246.4 364.5 244 C365.2 243.8 369 242.4 373 241 ' +
  'C381.4 238 412.8 228.1 419.9 226.2 C422.6 225.5 428.6 223.8 433.2 222.5 C442.9 219.7 473.6 211.9 ' +
  '480.1 210.5 C482.5 210 485.7 209.2 487.3 208.8 C490 208.1 495.1 206.9 511.2 203.3 C518.9 201.5 524 ' +
  '200.4 537.2 197.5 C543.6 196.2 555.5 193.6 563.8 191.7 C572 189.9 581.3 187.9 584.5 187.2 C637.1 ' +
  '175.7 654.5 168.1 661.1 153.7 C667.6 139.7 652.6 120.7 632.6 117.5 C626.6 116.5 356.3 116.8 351.5 ' +
  '117.8 C329.5 122.4 318.2 138.2 318.4 164.5 C319 255.1 319.1 261.8 320.2 261.3 C320.5 261.2 324.4 ' +
  '259.6 328.8 257.7 Z '

export function Mark({
  width = 44,
  sheen = false,
  className = '',
  title,
}: {
  width?: number | string
  /** A slow light sweep across the plate, for the large placements. */
  sheen?: boolean
  className?: string
  title?: string
}) {
  const raw = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const id = (n: string) => `m${raw}-${n}`
  return (
    <svg
      className={`mark ${className}`}
      viewBox={VIEWBOX}
      width={width}
      style={{ aspectRatio: '852 / 390', height: 'auto', overflow: 'visible' }}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {sheen && (
        <defs>
          <linearGradient id={id('sheen')} x1="0" y1="0" x2="864" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset=".2" stopColor="#fff" stopOpacity="0" />
            <stop offset=".28" stopColor="#fff" stopOpacity=".38" />
            <stop offset=".34" stopColor="#fff" stopOpacity="0" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="-900 0; 900 0; 900 0"
              keyTimes="0; .55; 1"
              dur="6s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>
      )}
      <path className="mark__shape" fill="currentColor" fillRule="evenodd" d={MARK} />
      {sheen && <path fill={`url(#${id('sheen')})`} fillRule="evenodd" d={MARK} />}
    </svg>
  )
}

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="logo">
      <Mark width={size} />
      <span className="logo__word">BUHKEL</span>
    </span>
  )
}

/** Four-point star, used as a small accent. */
export function Sparkle({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 0 Q11 9 20 10 Q11 11 10 20 Q9 11 0 10 Q9 9 10 0Z" fill="currentColor" />
    </svg>
  )
}
