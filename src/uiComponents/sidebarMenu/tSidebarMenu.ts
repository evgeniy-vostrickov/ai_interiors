export type TTabInfo<T> = {
    name: string;
    abbr: T;
    isEnabled: boolean;
    iconComponent?: React.ReactNode;
    isPermanentState?: boolean;
    href?: string;
};
