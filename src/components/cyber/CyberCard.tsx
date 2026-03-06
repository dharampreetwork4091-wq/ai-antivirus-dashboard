
import { cn } from "@/lib/utils";

interface CyberCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  variant?: 'default' | 'primary' | 'danger' | 'accent';
}

export function CyberCard({ children, className, title, subtitle, variant = 'default' }: CyberCardProps) {
  const variantStyles = {
    default: 'border-border/50',
    primary: 'border-primary/30',
    danger: 'border-destructive/30',
    accent: 'border-accent/30',
  };

  return (
    <div className={cn("cyber-panel p-4 group", variantStyles[variant], className)}>
      {(title || subtitle) && (
        <div className="mb-4 flex flex-col">
          {title && <h3 className="text-sm font-headline text-muted-foreground uppercase tracking-widest">{title}</h3>}
          {subtitle && <p className="text-xs text-muted-foreground/60 font-code">{subtitle}</p>}
        </div>
      )}
      <div className="relative z-10">{children}</div>
      <div className="absolute top-0 right-0 p-1 opacity-20">
        <div className="w-2 h-2 bg-foreground rounded-full" />
      </div>
    </div>
  );
}
