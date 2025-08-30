import { Editor } from "@monaco-editor/react";
import { Box, Button, Snackbar, Stack, Typography } from "@mui/material";
import { ChangeEvent, ReactNode, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import linkLogo from "../../assets/icons/link.svg";
import shareIcon from "../../assets/icons/Share.svg";
import bgImg from "../../assets/images/heroBg.png";
import appLogo from "../../assets/images/NoteCodeLogo.svg";
import AppButton from "../../components/AppButton";
import AppDropdown from "../../components/AppDropdown";
import AppErrorDialog from "../../components/AppErrorDialog";
import AppLoadingDialog from "../../components/AppLoadingDialog";
import { Scaled } from "../../constants";
import dependencies from "../../dependencies";
import ErrorResponse, { ErrorCode } from "../../models/error";
import { SnippetLanguage, SnippetTheme } from "../../models/snippet";

type RequestStatus =
  | "requesting"
  | "success"
  | "failed"
  | "not-yet-request"
  | "not-found";

const defaultHTMLCode = `<html>
  <head>
    <title>HTML Sample</title>
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <style type="text/css">
      h1 {
        color: #cca3a3;
      }
    </style>
    <script type="text/javascript">
      alert("I am a sample... visit devChallengs.io for more projects");
    </script>
  </head>
  <body>
    <h1>Heading No.1</h1>
    <input disabled type="button" value="Click me" />
  </body>
</html>`;

const HomePage = () => {
  const editorRef = useRef(null);
  const [snippetId, setSnippetId] = useState("");
  const [code, setCode] = useState(defaultHTMLCode);
  const [htmlCode, setHtmlCode] = useState(defaultHTMLCode);
  const [cssCode, setCssCode] = useState("");
  const [jsCode, setJsCode] = useState("");
  const [language, setLanguage] = useState<SnippetLanguage>("HTML");
  const [theme, setTheme] = useState<SnippetTheme>("Light");
  const [isShareDisabled, setIsShareDisabled] = useState<boolean>(false);
  const { uniqueId } = useParams();
  const [requestGetSnippetStatus, setRequestGetSnippetStatus] =
    useState<RequestStatus>("not-yet-request");
  const [requestShareSnippetStatus, setRequestShareSnippetStatus] =
    useState<RequestStatus>("not-yet-request");
  const [showErrorDialog, setShowErrorDialog] = useState<boolean>(false);
  const [errorDialogText, setErrorDialogText] = useState<string>("");
  const [shareLink, setShareLink] = useState<string>("");
  const [showShareLinkSnackbar, setShowShareLinkSnackbar] =
    useState<boolean>(false);
  const location = useLocation();
  const currentPathname = location.pathname;
  const navigate = useNavigate();

  useEffect(() => {
    if (uniqueId) {
      setRequestGetSnippetStatus("requesting");
      dependencies.usecases.snippet
        .getSnippet(uniqueId)
        .then((snippet) => {
          setSnippetId(snippet.id);
          setCode(snippet.code);
          setLanguage(snippet.language);
          setTheme(snippet.theme);
          setIsShareDisabled(true);
          setShareLink(window.location.href);
          setRequestGetSnippetStatus("success");
        })
        .catch((err) => {
          try {
            const errorResponse = err as ErrorResponse;
            errorResponse.errors.map((err) => {
              switch (err.code) {
                case ErrorCode.RecordNotFound:
                  setShowErrorDialog(true);
                  setErrorDialogText("Snippet not found.");
                  setRequestGetSnippetStatus("not-found");
                  break;
                default:
                  setShowErrorDialog(true);
                  setErrorDialogText(
                    "Something wrong happened. Please try again later."
                  );
                  setRequestGetSnippetStatus("failed");
                  console.log(err);
                  break;
              }
            });
          } catch (error) {
            setShowErrorDialog(true);
            setErrorDialogText(
              "Something wrong happened. Please try again later."
            );
            setRequestGetSnippetStatus("failed");
            console.log(error);
          }
        });
    }
  }, []);

  // @ts-ignore
  const handleEditorChange = (value) => {
    setCode(value);
    switch (language) {
      case "HTML":
        setHtmlCode(value);
        break;
      case "CSS":
        setCssCode(value);
        break;
      case "Javascript":
        setJsCode(value);
        break;
    }
    setIsShareDisabled(false);
  };

  // @ts-ignore
  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  const handleChangeLanguage = (
    e:
      | ChangeEvent<HTMLInputElement>
      | (Event & { target: { value: unknown; name: string } }),
    child: ReactNode
  ) => {
    setLanguage(e.target.value as SnippetLanguage);
    switch (e.target.value as SnippetLanguage) {
      case "HTML":
        setCode(htmlCode);
        break;
      case "CSS":
        setCode(cssCode);
        break;
      case "Javascript":
        setCode(jsCode);
        break;
    }
    setIsShareDisabled(false);
  };

  const handleChangeTheme = (
    e:
      | ChangeEvent<HTMLInputElement>
      | (Event & { target: { value: unknown; name: string } }),
    child: ReactNode
  ) => {
    setTheme(e.target.value as SnippetTheme);
    setIsShareDisabled(false);
  };

  const handleShare = () => {
    if (snippetId) {
      setRequestShareSnippetStatus("requesting");
      dependencies.usecases.snippet
        .updateSnippet(snippetId, code, language, theme)
        .then((snippet) => {
          setIsShareDisabled(true);
          setShareLink(window.location.href);
          setRequestShareSnippetStatus("success");
        })
        .catch((err) => {
          try {
            const errorResponse = err as ErrorResponse;
            errorResponse.errors.map((err) => {
              switch (err.code) {
                default:
                  setShowErrorDialog(true);
                  setErrorDialogText(
                    "Something wrong happened. Please try again later."
                  );
                  setRequestShareSnippetStatus("failed");
                  console.log(err);
                  break;
              }
            });
          } catch (error) {
            setShowErrorDialog(true);
            setErrorDialogText(
              "Something wrong happened. Please try again later."
            );
            setRequestShareSnippetStatus("failed");
            console.log(error);
          }
        });
    } else {
      setRequestShareSnippetStatus("requesting");
      dependencies.usecases.snippet
        .postSnippet(code, language, theme)
        .then((snippet) => {
          setSnippetId(snippet.id);
          setRequestShareSnippetStatus("success");
          setIsShareDisabled(true);
          navigate(`/${snippet.id}`);
          setShareLink(window.location.href);
        })
        .catch((err) => {
          try {
            const errorResponse = err as ErrorResponse;
            errorResponse.errors.map((err) => {
              switch (err.code) {
                default:
                  setShowErrorDialog(true);
                  setErrorDialogText(
                    "Something wrong happened. Please try again later."
                  );
                  setRequestShareSnippetStatus("failed");
                  console.log(err);
                  break;
              }
            });
          } catch (error) {
            setShowErrorDialog(true);
            setErrorDialogText(
              "Something wrong happened. Please try again later."
            );
            setRequestShareSnippetStatus("failed");
            console.log(error);
          }
        });
    }
  };

  const handleCopyLinkClick = () => {
    navigator.clipboard.writeText(shareLink);
    setShowShareLinkSnackbar(true);
  };

  const handleCopyLinkSnackbar = () => {
    setShowShareLinkSnackbar(false);
  };

  return (
    <Stack minHeight="100vh" minWidth="100vw" pb={4} bgcolor="#9a68ed">
      <Snackbar
        open={showShareLinkSnackbar}
        autoHideDuration={3000}
        message="Link copied to clipboard."
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        onClose={handleCopyLinkSnackbar}
      />
      <AppLoadingDialog
        isOpen={requestGetSnippetStatus === "requesting"}
        text="Fetching snippet..."
      />
      <AppLoadingDialog
        isOpen={requestShareSnippetStatus === "requesting"}
        text="Uploading snippet..."
      />
      <AppErrorDialog
        isOpen={showErrorDialog}
        text={errorDialogText}
        handleClickAway={() => setShowErrorDialog(false)}
      />
      <Box
        component="img"
        position="absolute"
        top="0"
        width={1}
        maxHeight={{ md: "90vh" }}
        height={{ xs: "70vh", md: "90vh" }}
        src={bgImg}
        zIndex={1}
      />
      <Stack
        alignItems="center"
        pt={4}
        zIndex={2}
        flexGrow={1}
        position="relative"
        spacing={2}
      >
        <Box
          width={{ xs: "100px", md: "150px" }}
          component="img"
          src={appLogo}
        />
        <Stack alignItems="center">
          <Typography
            fontSize={{ xs: Scaled.rem(24), md: Scaled.rem(28) }}
            fontWeight="bold"
          >
            Create & Share
          </Typography>
          <Typography
            fontSize={{ xs: Scaled.rem(28), md: Scaled.rem(32) }}
            fontWeight="bold"
          >
            Your Code easily
          </Typography>
        </Stack>
        <Stack
          width="100vw"
          maxWidth="1200px"
          px={{ xs: 1, md: 6, lg: 8 }}
          boxSizing="border-box"
        >
          <Stack
            width={1}
            bgcolor={theme === "Dark" ? "#121826" : "#FFFFFE"}
            p={2}
            boxSizing="border-box"
            borderRadius="15px"
          >
            <Editor
              height="60vh"
              width="100%"
              value={code}
              onMount={handleEditorDidMount}
              onChange={handleEditorChange}
              theme={theme === "Light" ? "light" : "vs-dark"}
              language={language.toLowerCase()}
            />
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent={{ sm: "space-between" }}
              alignItems={{ sm: "center" }}
              spacing={{ xs: 1, sm: 0 }}
              mt={{ xs: 1, sm: 0 }}
            >
              <Stack
                direction="row"
                spacing={1}
                justifyContent={{ xs: "center", sm: "normal" }}
              >
                <AppDropdown
                  options={["HTML", "CSS", "Javascript"]}
                  onChange={handleChangeLanguage}
                  value={language}
                />
                <AppDropdown
                  options={["Light", "Dark"]}
                  onChange={handleChangeTheme}
                  value={theme}
                />
              </Stack>
              <Stack
                direction={{ xs: "column", sm: "row-reverse" }}
                alignItems={{ xs: "center" }}
                alignContent={{ xs: "flex-end" }}
                spacing={{ xs: 1, sm: 2 }}
              >
                <AppButton
                  disabled={isShareDisabled}
                  startIcon={<Box component="img" src={shareIcon} />}
                  onClick={handleShare}
                >
                  Share
                </AppButton>
                {shareLink && (
                  <Stack
                    direction="row"
                    sx={{ alignItems: "center", textDecoration: "none" }}
                    color="#68748a"
                    component={Button}
                    width="240px"
                    fontFamily="outfit"
                    justifyContent={{ xs: "center", sm: "normal" }}
                    textTransform="none"
                    onClick={handleCopyLinkClick}
                  >
                    <Box
                      alt="link icon"
                      mr={1.5}
                      component="img"
                      src={linkLogo}
                    />
                    <Typography
                      sx={{
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                      }}
                    >
                      {shareLink}
                    </Typography>
                  </Stack>
                )}
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default HomePage;
