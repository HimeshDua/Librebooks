import type {ReactNode, Ref} from 'react';
import {Pip} from '@/components/pip';
import styles from './status-page.module.css';

export {StatusLink, ReloadButton} from './status-actions';

type StatusProps = {
  label: string;
  title: string;
  description: ReactNode;
  children: ReactNode;
  headingRef?: Ref<HTMLHeadingElement>;
  compact?: boolean;
  fullScreen?: boolean;
};

export function StatusPage({label, title, description, children, compact, fullScreen, headingRef}: StatusProps) {
  const Heading = compact ? 'h2' : 'h1';
  return (
    <section className={styles.page} data-size={compact ? 'compact' : fullScreen ? 'full' : 'page'}>
      <div className={styles.art} aria-hidden="true">
        <Pip size={compact ? 104 : 160} />
      </div>
      <p className={styles.label}>{label}</p>
      <Heading ref={headingRef} tabIndex={headingRef ? -1 : undefined} className={styles.title}>{title}</Heading>
      <p className={styles.description}>{description}</p>
      <div className={styles.actions}>{children}</div>
    </section>
  );
}
