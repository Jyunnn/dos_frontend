## MQTT 點位表

| Modbus Function | Modbus Address | Tagname | MQTT 點位 | Format | LoRaWAN | WiFi | Note1 | 隸屬 |
|---|---|---|---|---|---|---|---|---|
| FC03 | 0 | ReceivingTime | 001: | UINT16 | 年YYYY | 年YYYY |  | 宇辰 |
| FC03 | 1 | ReceivingTime | 002: | UINT16 | 月mm | 月mm |  | 宇辰 |
| FC03 | 2 | ReceivingTime | 003: | UINT16 | 日dd | 日dd |  | 宇辰 |
| FC03 | 3 | ReceivingTime | 004: | UINT16 | 時HH | 時HH |  | 宇辰 |
| FC03 | 4 | ReceivingTime | 005: | UINT16 | 分MM | 分MM |  | 宇辰 |
| FC03 | 5 | ReceivingTime | 006: | UINT16 | 秒SS | 秒SS |  | 宇辰 |
| FC03 | 6+7 | RemainingOil | 007: | FLOAT32 | 單位，float 正數 | 單位，float 正數 | 16，點位參照表要 2 格 | 宇辰 |
| FC03 | 8 | InjectorSpecification | 008: | UINT16 | 單位 | 單位 |  | 多加 |
| FC03 | 9 | CycleSetting | 009: | UINT16 | 1~12: 1~12月 ; 18: 18月; 19: 24月; 20: 36月 | 1~12: 1~12月 ; 18: 18月; 19: 24月; 20: 36月 |  | 多加 |
| FC03 | 10 | CycleSetting | 010 | UINT16 | 16: 15天 | 16: 15天 |  | 多加 |
| FC03 | 11 | CycleSetting | 011 | UINT16 | 17: 60小時 | 17:  60小時 |  | 多加 |
| FC03 | 12 | InjectionCount | 012: | UINT16 | 單位(次) | 單位(次) |  | 多加 |
| FC03 | 13 | InspectionCount | 013: | UINT16 | 單位(次) | 單位(次) |  | 多加 |
| FC03 | 14 | CapacityStatus | 014: | UINT16 | 0 正常; 1 異常 | 0 正常; 1 異常 |  | 多加 |
| FC03 | 15 | PressureStatus | 015: | UINT16 | 0 正常; 1 異常; 2 優化 | 0 正常; 1 異常; 2 優化 |  | 多加 |
| FC03 | 16 | TemperatureStatus | 016: | UINT16 | 0 正常; 1 異常 | 0 正常; 1 異常 |  | 多加 |
| FC03 | 17 | PowerStatus | 017: | UINT16 | 0 正常; 1 異常 | 0 正常; 1 異常 |  | 多加 |
| FC03 | 18 | PauseStatus | 018: | UINT16 | 0 正常; 1 暫停 | 0 正常; 1 暫停 |  | 多加 |
| FC03 | 19 | BatteryVoltage | 019: | UINT16 | 以整數表達，收到的值應除以10，單位 | - | 輔助碼為60即為6.0V | 多加 |
| FC03 | 20 | DeviceType | 020: | UINT16 | 1 LoRa | 2 WiFi |  | 宇辰 |
| FC03 | 21+22 | RSSI | 021: | FLOAT32 | float 負數 Received Signal Strength Indicator | - | 16，點位參照表要 2 格 | 宇辰 |
| FC03 | 23+24 | SNR | 022: | FLOAT32 | float 負數 | - | 16，點位參照表要 2 格 | 宇辰 |
| FC03 | 25 | ReportingTimes | 023: | INT16 | 1 定時回報2次,間隔10sec | - | 非數字就是Base16 | 多加 |
| FC03 | 26 | AuxiliaryCode | 024: | UINT16 | 第一碼 10 進制 ASCII CODE 多加欣業參照：01 Sensing Fail:壓力狀態=01 & 輔助碼 | 第一碼 10 進制 ASCII CODE 多加欣業參照：01 Sensing Fail:壓力狀態=01 & 輔助碼 |  | 多加 |
| FC03 | 27 | AuxiliaryCode | 025 | UINT16 | 第二碼 10 進制 ASCII CODE 多加欣業參照：01 Sensing Fail:壓力狀態=01 & 輔助碼 | 第二碼 10 進制 ASCII CODE 多加欣業參照：01 Sensing Fail:壓力狀態=01 & 輔助碼 | 多加 |  |
| FC03 | 28 | S/N | 026: | UINT16 | S/N 第一碼 10 進制 ASCII CODE | S/N 第一碼 10 進制 ASCII CODE |  | 多加 |
| FC03 | 29 | S/N | 027: | UINT16 | S/N 第二碼 10 進制 ASCII CODE | S/N 第二碼 10 進制 ASCII CODE |  | 多加 |
| FC03 | 30 | S/N | 028: | UINT16 | S/N 第三碼 10 進制 ASCII CODE | S/N 第三碼 10 進制 ASCII CODE |  | 多加 |
| FC03 | 31 | S/N | 029: | UINT16 | S/N 第四碼 10 進制 ASCII CODE | S/N 第四碼 10 進制 ASCII CODE |  | 多加 |
| FC03 | 32 | S/N | 030: | UINT16 | S/N 第五碼 10 進制 ASCII CODE | S/N 第五碼 10 進制 ASCII CODE |  | 多加 |
| FC03 | 33 | S/N | 031: | UINT16 | S/N 第六碼 10 進制 ASCII CODE | S/N 第六碼 10 進制 ASCII CODE |  | 多加 |
| FC03 | 34 | S/N | 032: | UINT16 | S/N 第七碼 10 進制 ASCII CODE | S/N 第七碼 10 進制 ASCII CODE |  | 多加 |
| FC03 | 35 | S/N | 033: | UINT16 | S/N 第八碼 10 進制 ASCII CODE | S/N 第八碼 10 進制 ASCII CODE |  | 多加 |
| FC03 | 36 | Reserved | 034: | UINT16 | 版本號 | 版本號 | 若是255，表示25.5 | 多加 |
| FC03 | 37 | Reserved | 035: | UINT16 | 測試保留 16int to dec | 測試保留 16int to dec |  | 多加 |
| FC03 | 38 | Reserved | 036: | UINT16 | 測試保留 16int to dec | 測試保留 16int to dec |  | 多加 |


## MQTT 回傳內容

```json

{
    "001": 2026,
    "002": 1,
    "003": 16,
    "004": 10,
    "005": 55,
    "006": 3,
    "007": 180.96,
    "008": 200,
    "009": 1,
    "010": 0,
    "011": 0,
    "012": 34,
    "013": 35,
    "014": 0,
    "015": 0,
    "016": 1,
    "017": 0,
    "018": 0,
    "019": 58,
    "020": 1,
    "021": -61,
    "022": 9.800000190734863,
    "023": 1,
    "024": 102,
    "025": 102,
    "026": 48,
    "027": 48,
    "028": 48,
    "029": 52,
    "030": 51,
    "031": 48,
    "032": 49,
    "033": 56,
    "034": 255,
    "035": 255,
    "036": 255
}
```