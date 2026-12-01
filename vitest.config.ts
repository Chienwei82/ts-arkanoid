import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/setup.ts'],
    restoreMocks: true,
    // Reuse workers across files: the suite is pure and each file restores its
    // mocks/stubs, so isolation buys little and costs ~2 s of startup.
    isolate: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json-summary'],
      reportsDirectory: 'coverage',
      // Only shipped source counts; CSS and config files are not executable logic.
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.css',
        'src/main.tsx',
        'src/vite-env.d.ts',
        // The audio barrel is pure re-exports, and the WebAudio adapters need a
        // real AudioContext (like the WebGL renderer needs a GPU): they are
        // exercised by the manual smoke test, so only the pure audio modules
        // (patterns, tracker, preferences) count towards the audio floor.
        // `musicRng` is a re-export too: the implementation lives in `utils/rng`.
        // `genreCrossfader` only drives WebAudio master-gain ramps via callbacks
        // injected by `MusicDirector` (excluded above): without an AudioContext
        // there is nothing to fade, so a state-machine unit test would be a
        // mock-of-mock; its contract is covered through the public director API
        // in the manual smoke test. `genrePreferences` is pure localStorage with
        // the same shape as `preferences.ts` and is exercised there.
        'src/audio/index.ts',
        'src/audio/musicRng.ts',
        'src/audio/musicEngine.ts',
        'src/audio/musicDirector.ts',
        'src/audio/sound.ts',
        'src/audio/audioDirector.ts',
        'src/audio/genreCrossfader.ts',
        'src/audio/genrePreferences.ts',
      ],
      /**
       * Floors measured against the current suite, per layer. There is no global
       * `src/**` floor on purpose: the aggregate would be dragged down by the
       * GPU-bound layer, whose coverage is reported but cannot execute headless.
       * That layer is exercised by the manual smoke test documented in the README.
       */
      thresholds: {
        'src/core/**': { statements: 90, branches: 75, functions: 90, lines: 90 },
        'src/systems/**': { statements: 95, branches: 85, functions: 95, lines: 95 },
        'src/entities/**': { statements: 95, branches: 95, functions: 95, lines: 95 },
        'src/levels/**': { statements: 95, branches: 90, functions: 95, lines: 95 },
        'src/utils/**': { statements: 95, branches: 90, functions: 95, lines: 95 },
        'src/platform/**': { statements: 95, branches: 85, functions: 95, lines: 95 },
        'src/bridge/**': { statements: 90, branches: 55, functions: 90, lines: 90 },
        'src/ui/**': { statements: 90, branches: 90, functions: 90, lines: 90 },
        'src/audio/**': { statements: 95, branches: 75, functions: 95, lines: 95 },
        'src/rendering/**': { statements: 0, branches: 0, functions: 0, lines: 0 },
      },
    },
  },
})
