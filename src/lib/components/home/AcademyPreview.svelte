<script lang="ts">
	type Piece = [text: string, kind?: 'k' | 'f' | 's'];

	const code: Piece[][] = [
		[['def ', 'k'], ['greet', 'f'], ['(name):']],
		[
			['    '],
			['print', 'f'],
			['('],
			['f"Привет, ', 's'],
			['{', 'k'],
			['name'],
			['}', 'k'],
			['!"', 's'],
			[')']
		],
		[],
		[['greet', 'f'], ['('], ['"Нови Сад"', 's'], [')']]
	];
</script>

<div class="preview" role="img" aria-label="Урок курса Python в Академии: код первого урока">
	<div class="sheet" aria-hidden="true">
		<p class="title">Урок 1. Введение</p>
		<pre class="font-mono">{#each code as line, i}<span class="number">{i + 1}</span
				>{#each line as [text, kind]}<span class={kind}>{text}</span>{/each}{'\n'}{/each}</pre>
		<p class="prompt font-mono">
			<span class="k">&gt;</span> Запустить программу? <span class="opacity-60">(y/n)</span><span
				class="caret"
			></span>
		</p>
	</div>
</div>

<style>
	.preview {
		position: absolute;
		inset: 0;
		container-type: size;
		cursor: default;
		user-select: none;
	}

	.sheet {
		--rule: color-mix(in srgb, var(--color-blue) 16%, transparent);
		--hole: radial-gradient(circle at 1.1em 1.3em, transparent 0.36em, #000 calc(0.36em + 0.5px)) 0 0 /
			100% 2.6em repeat-y;
		position: absolute;
		font-size: 4cqh;
		line-height: 1.75;
		top: max(6%, calc(100% - 18em));
		right: -40%;
		bottom: -60%;
		left: max(28%, calc(100% / 6 + 5em));
		padding: 1.2em 1.4em 1.2em 2.6em;
		border-radius: 0.5em;
		transform: rotate(7deg) skewX(-4deg);
		transform-origin: 0 0;
		background:
			linear-gradient(to bottom, transparent calc(1.75em - 1px), var(--rule) 0) 0 1.2em / 100% 1.75em
				repeat-y,
			var(--color-raised);
		-webkit-mask: var(--hole);
		mask: var(--hole);
	}

	.title,
	.k,
	.f {
		font-weight: 600;
	}

	pre {
		margin: 0;
	}

	.number {
		display: inline-block;
		width: 1.8em;
		color: var(--color-muted);
		opacity: 0.6;
	}

	.k,
	.s {
		color: var(--color-blue);
	}

	.prompt {
		margin-top: 1.75em;
		white-space: nowrap;
	}

	.caret {
		display: inline-block;
		width: 0.55em;
		height: 1.1em;
		margin-left: 0.4em;
		vertical-align: -0.2em;
		background: var(--color-blue);
	}
</style>
