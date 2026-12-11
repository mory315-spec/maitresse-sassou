export default function PageLegale({ titre, maj, children }) {
  return (
    <main className="conteneur etroit legal" style={{ maxWidth: 760 }}>
      <h1 style={{ fontSize: 38 }}>{titre}</h1>
      <p className="petit">Dernière mise à jour : {maj}</p>
      {children}
    </main>
  );
}
