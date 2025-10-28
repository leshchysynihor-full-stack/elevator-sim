import * as Select from "@radix-ui/react-select";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  GlobeIcon,
} from "@radix-ui/react-icons";
import { useT } from "../i18n";

export function LangSelect() {
  const { t, lang, setLang } = useT();

  return (
    <div className="lang-select">
      <Select.Root value={lang} onValueChange={(v) => setLang(v)}>
        <Select.Trigger className="SelectTrigger" aria-label="Language">
          <div className="SelectTriggerInner">
            <GlobeIcon />
            <span className="SelectTriggerLabel">{t("language")}</span>
          </div>
          <Select.Value />
          <Select.Icon className="SelectIcon">
            <ChevronDownIcon />
          </Select.Icon>
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            className="SelectContent"
            sideOffset={6}
            position="popper"
          >
            <Select.ScrollUpButton className="SelectIcon SelectScroll">
              <ChevronUpIcon />
            </Select.ScrollUpButton>

            <Select.Viewport className="SelectViewport">
              <Select.Group>
                <Select.Label className="SelectLabel">
                  {t("language")}
                </Select.Label>

                <Select.Item value="en" className="SelectItem">
                  <Select.ItemIndicator className="SelectIcon">
                    <CheckIcon />
                  </Select.ItemIndicator>
                  <Select.ItemText>English</Select.ItemText>
                </Select.Item>

                <Select.Item value="pl" className="SelectItem">
                  <Select.ItemIndicator className="SelectIcon">
                    <CheckIcon />
                  </Select.ItemIndicator>
                  <Select.ItemText>Polski</Select.ItemText>
                </Select.Item>
              </Select.Group>
            </Select.Viewport>

            <Select.ScrollDownButton className="SelectIcon SelectScroll">
              <ChevronDownIcon />
            </Select.ScrollDownButton>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}
