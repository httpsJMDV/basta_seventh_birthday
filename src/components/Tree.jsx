import tree from '../assets/tree.webp';

export default function Tree({ size }) {
  return <img className={`tree tree-${size}`} src={tree} alt="" />;
}
