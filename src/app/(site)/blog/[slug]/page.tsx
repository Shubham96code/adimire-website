import { redirect } from 'next/navigation';

export default function LegacyBlogPostRedirect({ params }: { params: { slug: string } }) {
  redirect(`/insights/${params.slug}`);
}
