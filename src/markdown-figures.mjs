// A figure whose caption is written as the alt text of its image:
//
//   ![Hình 1. The caption of the figure.](figures/x.svg)
//
// When an image stands alone in its paragraph and no caption paragraph follows it, its alt
// text is added as that paragraph. The figure then reads like one written the other way:
//
//   ![A short description](figures/x.svg)
//
//   *Hình 1. The caption of the figure.*

/** A caption paragraph: a paragraph that is one run of italics. */
const isCaption = (node) =>
	node?.type === 'paragraph' && node.children.length === 1 && node.children[0].type === 'emphasis';

export const altCaptionPlugin = {
	name: 'alt-caption',
	paragraph(node, ctx) {
		const [image] = node.children;
		if (node.children.length !== 1 || image.type !== 'image' || !image.alt) return;
		if (isCaption(ctx.parent(node).children[ctx.indexOf(node) + 1])) return;
		ctx.insertAfter(node, {
			type: 'paragraph',
			children: [{ type: 'emphasis', children: [{ type: 'text', value: image.alt }] }],
		});
	},
};
