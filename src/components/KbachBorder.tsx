interface KbachBorderProps {
  className?: string;
}

export const KbachBorder = ({ className = '' }: KbachBorderProps) => (
  <div aria-hidden="true" className={`kbach-border ${className}`}>
    <span className="kbach-corner kbach-corner-top-left" />
    <span className="kbach-corner kbach-corner-top-right" />
    <span className="kbach-corner kbach-corner-bottom-left" />
    <span className="kbach-corner kbach-corner-bottom-right" />
  </div>
);
