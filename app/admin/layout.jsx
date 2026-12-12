import AdminBarre from '@/components/AdminBarre';

export default function AdminLayout({ children }) {
  return (
    <div className="admin-coque">
      <AdminBarre />
      <div className="admin-contenu">{children}</div>
    </div>
  );
}
