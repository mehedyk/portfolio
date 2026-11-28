import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguageStore } from '@/stores/languageStore';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguageStore();

  const toggleLanguage = () => {
    // Quick toggle between English and Bangla
    setLanguage(language === 'en' ? 'bn' : 'en');
  };


  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Switch to Bangla' : 'Switch to English'}
            className="relative group"
          >
            {/* Text, not flag emoji: Windows has no flag glyphs and showed a bare "GB". */}
            <span className="font-mono text-xs font-semibold">{language === 'bn' ? 'বাং' : 'EN'}</span>
            <Globe className="w-3 h-3 absolute -bottom-0.5 -right-0.5 text-primary opacity-70" />
          </Button>
        </motion.div>
      </TooltipTrigger>
      <TooltipContent>
        <p>{language === 'en' ? 'বাংলায় দেখুন' : 'View in English'}</p>
      </TooltipContent>
    </Tooltip>
  );
};
