import { Search } from 'lucide-react';
import { Input } from '../common/Input';

export function SearchBar() {
  return (
    <div className="px-3 pt-3">
      <Input
        placeholder="搜美食、生鲜、奶茶..."
        prefix={<Search size={18} />}
        className="shadow-sm"
      />
    </div>
  );
}