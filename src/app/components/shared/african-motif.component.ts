import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type AfricanMotifVariant = 'arcs' | 'vagues' | 'soleil' | 'chevrons' | 'petales';

@Component({
  selector: 'app-african-motif',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    class: 'pointer-events-none select-none',
  },
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 440 165"
      fill="none"
      class="block h-auto w-full"
    >
      @switch (variant()) {
        @case ('vagues') {
          <path
            d="M 18 168 C 56 120, 96 76, 152 68 C 208 60, 242 94, 298 84 C 350 75, 396 42, 444 26 L 444 45 C 398 61, 354 93, 300 102 C 242 112, 206 79, 154 86 C 104 93, 68 132, 39 168 Z"
            fill="currentColor"
          />
          <path
            d="M 74 168 C 106 132, 138 104, 184 99 C 232 94, 266 122, 318 113 C 364 105, 404 78, 444 64 L 444 83 C 406 97, 368 123, 320 131 C 264 140, 230 113, 186 117 C 146 121, 118 144, 96 168 Z"
            fill="currentColor"
          />
          <path
            d="M 136 168 C 162 144, 188 128, 224 126 C 264 124, 296 146, 342 139 C 380 133, 412 114, 444 102 L 444 121 C 414 133, 382 151, 344 157 C 294 164, 262 143, 226 144 C 196 145, 174 156, 158 168 Z"
            fill="currentColor"
          />
          <path
            d="M 294 168 C 334 166, 388 156, 444 138 L 444 157 C 406 169, 366 168, 336 168 Z"
            fill="currentColor"
          />
        }
        @case ('soleil') {
          <path
            d="M 252 168 C 264 122, 306 92, 358 92 C 394 92, 424 108, 444 132 L 444 168 Z"
            fill="currentColor"
          />
          <path
            d="M 148 164 C 178 154, 206 148, 232 146 L 234 163 C 208 165, 180 168, 152 168 Z"
            fill="currentColor"
          />
          <path
            d="M 170 100 C 198 108, 226 117, 250 127 L 242 142 C 218 132, 190 123, 162 115 Z"
            fill="currentColor"
          />
          <path
            d="M 218 46 C 242 66, 264 87, 282 106 L 269 118 C 251 98, 228 78, 204 59 Z"
            fill="currentColor"
          />
          <path
            d="M 288 18 C 302 44, 314 68, 323 91 L 306 97 C 297 74, 285 50, 271 25 Z"
            fill="currentColor"
          />
          <path
            d="M 364 14 C 365 40, 365 64, 364 84 L 346 84 C 347 64, 347 40, 346 14 Z"
            fill="currentColor"
          />
          <path
            d="M 434 32 C 420 54, 408 74, 397 92 L 382 83 C 393 64, 406 44, 420 22 Z"
            fill="currentColor"
          />
        }
        @case ('chevrons') {
          <path
            d="M 74 168 C 122 116, 178 68, 256 26 C 278 14, 298 14, 320 26 C 368 52, 408 78, 444 106 L 444 128 C 406 98, 365 71, 315 44 C 296 34, 280 34, 261 44 C 188 84, 136 128, 98 168 Z"
            fill="currentColor"
          />
          <path
            d="M 126 168 C 168 126, 214 88, 272 58 C 288 50, 302 50, 318 58 C 362 80, 404 106, 444 138 L 444 160 C 402 126, 360 100, 313 76 C 299 69, 289 69, 275 76 C 222 104, 180 138, 150 168 Z"
            fill="currentColor"
          />
          <path
            d="M 180 168 C 214 138, 248 112, 284 94 C 296 88, 306 88, 318 94 C 354 112, 390 136, 424 168 L 398 168 C 368 142, 338 122, 311 110 C 302 106, 296 106, 287 110 C 256 126, 228 146, 204 168 Z"
            fill="currentColor"
          />
          <path
            d="M 238 168 C 260 152, 278 140, 294 134 C 302 131, 308 131, 316 134 C 332 140, 350 152, 370 168 Z"
            fill="currentColor"
          />
        }
        @case ('petales') {
          <path
            d="M 278 168 C 242 128, 196 106, 138 112 C 172 146, 218 166, 278 168 Z"
            fill="currentColor"
          />
          <path
            d="M 322 168 C 298 110, 266 56, 224 24 C 208 74, 226 128, 274 168 Z"
            fill="currentColor"
          />
          <path
            d="M 360 168 C 368 106, 360 52, 336 14 C 304 54, 302 114, 326 168 Z"
            fill="currentColor"
          />
          <path
            d="M 392 168 C 418 128, 434 90, 444 54 L 444 126 C 432 144, 416 158, 392 168 Z"
            fill="currentColor"
          />
        }
        @default {
          <path
            d="M 78 168 C 94 126, 122 92, 162 67 C 202 42, 250 28, 304 23 C 356 19, 402 31, 444 53 L 444 72 C 404 49, 358 38, 306 41 C 256 44, 211 58, 174 81 C 138 104, 112 133, 98 168 Z"
            fill="currentColor"
          />
          <path
            d="M 116 168 C 132 136, 158 109, 194 90 C 232 69, 278 58, 326 57 C 372 56, 412 69, 444 89 L 444 108 C 412 88, 372 74, 326 74 C 281 74, 239 85, 204 104 C 172 122, 148 143, 134 168 Z"
            fill="currentColor"
          />
          <path
            d="M 162 168 C 178 144, 202 124, 234 110 C 268 95, 306 89, 344 92 C 382 95, 416 109, 444 130 L 444 150 C 416 128, 383 112, 344 109 C 309 106, 274 111, 243 125 C 215 137, 195 151, 182 168 Z"
            fill="currentColor"
          />
          <path
            d="M 208 168 C 226 147, 254 133, 286 126 C 320 119, 356 122, 386 135 C 404 143, 418 154, 428 168 L 407 168 C 397 156, 384 147, 368 142 C 343 134, 314 134, 288 141 C 263 147, 244 156, 230 168 Z"
            fill="currentColor"
          />
          <path
            d="M 264 168 C 282 156, 304 150, 326 151 C 347 152, 366 158, 380 168 Z"
            fill="currentColor"
          />
        }
      }
    </svg>
  `,
})
export class AfricanMotifComponent {
  readonly variant = input<AfricanMotifVariant>('arcs');
}
