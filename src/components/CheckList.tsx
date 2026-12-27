export default function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="checks">
      {items.map((item) => (
        <li key={item}>
          <i className="pi pi-check-circle" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
