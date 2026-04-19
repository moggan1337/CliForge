export class Command {
  private name_ = '';
  private desc_ = '';
  private actions: Array<{ cmd: string; fn: Function }> = [];
  name(n: string) { this.name_ = n; return this; }
  description(d: string) { this.desc_ = d; return this; }
  command(cmd: string, fn: Function) { this.actions.push({ cmd, fn }); return this; }
  parse(argv: string[]) { console.log(`Running: ${this.name_}`); }
}
export class Option { constructor(public flags: string, public desc: string) {} }
export class Argument { constructor(public name: string, public desc: string) {} }
export default Command;
