import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useLanguage, languageOptions } from "@/lib/language-context";
import { Globe } from "lucide-react";

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();
  
  const currentOption = languageOptions.find(opt => opt.value === language);
  
  return (
    <div className="flex items-center gap-2">
      <Globe className="h-4 w-4 text-muted-foreground" />
      <Select value={language} onValueChange={setLanguage}>
        <SelectTrigger className="w-[150px]" data-testid="select-language">
          <SelectValue>
            <div className="flex items-center gap-2">
              <span>{currentOption?.flag}</span>
              <span className="text-sm">{currentOption?.label.split(' ')[1] || t.language}</span>
            </div>
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {languageOptions.map((option) => (
            <SelectItem key={option.value} value={option.value} data-testid={`option-language-${option.value}`}>
              <div className="flex items-center gap-2">
                <span>{option.flag}</span>
                <span>{option.label.split(' ')[1]}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}