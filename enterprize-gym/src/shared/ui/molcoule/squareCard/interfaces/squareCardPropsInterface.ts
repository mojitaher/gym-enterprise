/**
 * پراپ‌های کارت مربعی (Square Card)
 *
 * یک مربع 175×175 که فقط یک تکست در وسطش دارد.
 */
export default interface SQUARE_CARD_PROPS_INTERFACE {
  text: string;
  onClick?:()=>void;
  className?:string;
}
