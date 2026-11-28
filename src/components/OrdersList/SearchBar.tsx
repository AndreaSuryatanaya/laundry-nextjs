import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface SearchBarProps {
  searchQuery: string;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  filteredCount: number;
  onSearch: (query: string) => void;
}

export default function SearchBar({ searchQuery, searchInputRef, filteredCount, onSearch }: SearchBarProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = (formData.get('search') as string || '').trim();
    onSearch(query);
    // Blur the input after submission so user can use number keys
    searchInputRef.current?.blur();
  };

  return (
    <Card className="p-4">
      <form onSubmit={handleSubmit}>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              ref={searchInputRef}
              type="text"
              name="search"
              defaultValue={searchQuery}
              placeholder="Search by order number, customer name or phone... (Press '/' to focus)"
              className="pl-10"
            />
          </div>
          <Button type="submit">
            Search
          </Button>
        </div>
      </form>
      {searchQuery && (
        <p className="text-xs text-muted-foreground mt-2">
          Showing {filteredCount} result{filteredCount !== 1 ? 's' : ''} for "{searchQuery}"{' '}
          <kbd className="px-1.5 py-0.5 text-xs font-semibold border rounded">Esc</kbd>/
          <kbd className="px-1.5 py-0.5 text-xs font-semibold border rounded">Home</kbd> to clear
        </p>
      )}
    </Card>
  );
}
