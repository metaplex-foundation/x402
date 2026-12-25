// Type-checked with `moduleResolution: node16`, so the package resolves through
// the `import` condition to dist/types/index.d.mts.
import {
  createMetaplexCoreExecuteDelegateClientExtension,
  getModels,
  METAPLEX_X402_BASE_URL,
  MetaplexSvmExactScheme,
  type AuthorizeMetaplexCoreExecuteDelegateOptions,
  type MetaplexSvmSigner,
  type MetaplexX402Model,
} from '@metaplex-foundation/x402';

type Checked =
  | MetaplexSvmExactScheme
  | typeof getModels
  | typeof METAPLEX_X402_BASE_URL
  | MetaplexSvmSigner // from umi and kit
  | MetaplexX402Model // from zod
  | ReturnType<MetaplexSvmExactScheme['findDefaultAsset']> // from @x402/core
  | ReturnType<typeof createMetaplexCoreExecuteDelegateClientExtension> // from @x402/core/client
  | AuthorizeMetaplexCoreExecuteDelegateOptions['signer']; // from @x402/extensions

// Fails to compile if one of these types resolved to `any`: the whole union is
// then `any`, it accepts a symbol, and TypeScript reports an unused directive.
// @ts-expect-error
export const notAny: Checked = Symbol();
