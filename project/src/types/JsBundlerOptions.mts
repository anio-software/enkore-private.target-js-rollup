//
// NB: simplified type, in order to not have to include
// all types defined in the "rollup" package
//
type ResolveResult = string|null|{
	id: string
	external: boolean
}

type RollupPlugin = {
	name: string

	intro?: () => string
	resolveId?: (id: string) => ResolveResult|Promise<ResolveResult>
	load?: (id: string) => string|null|Promise<string|null>
	transform?: (code: string, id: string) => string|null|Promise<string|null>
}

export type JsBundlerPlugin = {
	when: "pre" | "post"
	plugin: RollupPlugin
}

export type JsBundlerOptions = {
	outputFormat?: "es" | "iife"
	minify?: boolean
	treeshake?: boolean|{
		moduleSideEffects?: (
			(id: string, external: boolean) => boolean
		)|undefined
	}
	externals?: string[]

	additionalPlugins?: JsBundlerPlugin[]
	onRollupLogFunction?: ((level: string, message: string) => undefined)|undefined
}
