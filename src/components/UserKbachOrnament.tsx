import { weddingAssets } from '../config/weddingAssets';

interface UserKbachOrnamentProps {
  type?: 'crest' | 'divider' | 'medallion';
  className?: string;
}

export const UserKbachOrnament = ({ type = 'divider', className = '' }: UserKbachOrnamentProps) => {
  if (type === 'crest') {
    return <img className={`user-kbach-crest ${className}`} src={weddingAssets.shared.topOrnament} alt="" />;
  }

  if (type === 'medallion') {
    return <img className={`user-kbach-medallion ${className}`} src={weddingAssets.shared.medallion} alt="" />;
  }

  return (
    <div className={`user-kbach-divider ${className}`} aria-hidden="true">
      <span />
      <img src={weddingAssets.shared.medallion} alt="" />
      <span />
    </div>
  );
};
