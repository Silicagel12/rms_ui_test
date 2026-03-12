interface Props {
  params: { id: string };
}

export default function DynamicPage({ params }: Props) {
  return (
    <main>
      <h1>ID Page: {params.id}</h1>
    </main>
  );
}
