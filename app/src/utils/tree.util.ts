import type { PositionedNode, SearchTreeNode } from "@/interfaces/search.interface";

// Places every node by its depth and the leaves below it, in percent.
export const layoutTree = (tree: readonly SearchTreeNode[], rootId: string): PositionedNode[] => {
  const byId = new Map(tree.map((node) => [node.id, node]));
  if (!byId.get(rootId)) return [];

  const positions = new Map<string, { x: number; y: number; depth: number }>();
  let leafIndex = 0;
  const leafGap = 18;

  const walk = (id: string | null, depth: number): number => {
    if (!id) return leafIndex;
    const node = byId.get(id);
    if (!node) return leafIndex;

    if (!node.left_id && !node.right_id) {
      const x = leafIndex * leafGap + 10;
      leafIndex += 1;
      positions.set(id, { x, y: 0, depth });
      return x;
    }

    const leftX = walk(node.left_id, depth + 1);
    const rightX = walk(node.right_id, depth + 1);
    const x = node.left_id && node.right_id ? (leftX + rightX) / 2 : (node.left_id ? leftX : rightX);
    positions.set(id, { x, y: 0, depth });
    return x;
  };

  walk(rootId, 0);
  const values = Array.from(positions.values());
  const maxX = Math.max(20, ...values.map((p) => p.x)) + 10;
  const maxDepth = Math.max(1, ...values.map((p) => p.depth));
  const xPad = 8;
  const yPad = 10;

  return tree.flatMap((node) => {
    const pos = positions.get(node.id);
    if (!pos) return [];
    const x = xPad + ((pos.x / maxX) * (100 - xPad * 2));
    const y = yPad + ((pos.depth / maxDepth) * (100 - yPad * 2));
    return [{ ...node, x, y }];
  });
};
