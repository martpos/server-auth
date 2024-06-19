import { mid } from "@mart-dev/id";

export class generateCode {
  value: number;
  expire_at: Date;
  constructor(time: "24-hours" | "30-days") {
    const timeParse = time === "24-hours" ? 24 : 30;
    this.value = Number(mid({ charactersSet: "numbers", length: 10 }));
    this.expire_at = new Date(
      Date.now() + Number(timeParse) * 24 * 60 * 60 * 1000
    );
  }
}
