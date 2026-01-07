import { useParams } from 'react-router-dom';
import { SessionEditor } from '@/components/SessionEditor';

export function SessionEditorPage() {
  const { id } = useParams<{ id?: string }>();
  const sessionId = id ? parseInt(id) : undefined;
  return <SessionEditor sessionId={sessionId} />;
}
