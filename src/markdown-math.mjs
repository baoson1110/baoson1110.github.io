// Build-time math: turns the math nodes that Sätteri emits (`features.math`) into KaTeX HTML.
//
//   $...$                 inline formula      <code class="language-math math-inline">
//   $$...$$ on one line   display formula     the same, plus `math-display` (added below)
//   $$ on its own lines   display formula     <pre><code class="language-math math-display">

import katex from 'katex';

/** Sätteri parses one-line `$$...$$` as inline math. Mark it, so it is set as a display formula. */
export const displayMathPlugin = ({ source }) => ({
	name: 'display-math',
	options: { position: true },
	inlineMath(node) {
		if (!source.startsWith('$$', node.position.start.offset)) return;
		return {
			...node,
			data: { hProperties: { className: ['language-math', 'math-inline', 'math-display'] } },
		};
	},
});

const hasClass = (node, name) =>
	node?.type === 'element' && (node.properties?.className ?? []).includes(name);

function render(tex, displayMode, ctx) {
	try {
		// throwOnError: a formula KaTeX cannot parse fails the build instead of shipping as raw source.
		const html = katex.renderToString(tex, { displayMode, throwOnError: true, strict: 'ignore' });
		return { type: 'raw', value: html };
	} catch (error) {
		throw new Error(`KaTeX could not render "${tex}" in ${ctx.fileURL ?? 'a Markdown file'}: ${error.message}`);
	}
}

export const katexPlugin = {
	name: 'katex',
	element: {
		filter: ['pre', 'code'],
		visit(node, ctx) {
			if (node.tagName === 'pre') {
				const code = node.children?.find((child) => hasClass(child, 'math-display'));
				return code ? render(ctx.textContent(code), true, ctx) : undefined;
			}
			if (!hasClass(node, 'math-inline')) return;
			return render(ctx.textContent(node), hasClass(node, 'math-display'), ctx);
		},
	},
};
