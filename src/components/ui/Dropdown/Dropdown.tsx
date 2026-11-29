import styles from './Dropdown.module.css';

interface DropdownProps {
  value: number
  onChangeSelect: (val: number) => void
  data: number[]
}

const Dropdown = ({value, onChangeSelect, data}: DropdownProps) => {
  return (
    <select className={styles.select} value={value} onChange={e => onChangeSelect(Number(e?.target?.value))} name="select">
      {data.map(i => (<option key={i} value={i}>{i}</option>))}
    </select>
  );
}

export default Dropdown;
