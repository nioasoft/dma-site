import Breadcrumbs from './Breadcrumbs';
import HouseCanvas from './house/HouseCanvas';
import type { SystemId } from './house/systems';
import MotionToggle from './MotionToggle';
import Section from './Section';
import styles from './ServiceHero.module.css';

type Props = {
    title: string;
    subtitle: string;
    breadcrumbs: { label: string; href?: string }[];
    /** The system that is lit in the house, or all of them. */
    system: SystemId | 'all';
};

/** Opening of every service page: the title beside the transparent house. */
export default function ServiceHero({ title, subtitle, breadcrumbs, system }: Props) {
    return (
        <Section variant="hero" className={styles.hero}>
            <Breadcrumbs items={breadcrumbs} />
            <div className={styles.layout}>
                <div className={styles.text}>
                    <h1 className={styles.title}>{title}</h1>
                    <p className={styles.subtitle}>{subtitle}</p>
                    <div className={styles.toggle}>
                        <MotionToggle />
                    </div>
                </div>
                <div className={styles.house}>
                    <HouseCanvas active={system} />
                </div>
            </div>
        </Section>
    );
}
